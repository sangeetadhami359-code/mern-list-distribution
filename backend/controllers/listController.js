import fs from 'fs';
import csv from 'csv-parser';
import path from 'path';
import User from '../models/User.js';
import ListItem from '../models/ListItem.js';

export const uploadList = async (req, res) => {
  const filePath = req.file ? req.file.path : null;

  if (!req.file) {
    return res.status(400).json({ message: 'Please upload a file.' });
  }

  // File type validation
  const allowedExtensions = ['.csv'];
  const ext = path.extname(req.file.originalname).toLowerCase();
  if (!allowedExtensions.includes(ext)) {
    fs.unlinkSync(filePath); // Clean up uploaded file
    return res.status(400).json({ message: 'Invalid file type. Only CSV files are allowed.' });
  }

  try {
    const agents = await User.find({ role: 'agent' }).limit(5);
    if (agents.length < 5) {
      return res.status(400).json({ message: 'Not enough agents. Please add at least 5 agents to distribute the list.' });
    }

    let results = [];

    const processAndDistribute = async (items) => {
     
      if (items.length > 0) {
        const headers = Object.keys(items[0]);
        const requiredHeaders = ['FirstName', 'Phone'];
        const hasRequiredHeaders = requiredHeaders.every(header => headers.includes(header));

        if (!hasRequiredHeaders) { // Throw an error to be caught by the caller
          throw new Error('Invalid file format. Must include "FirstName" and "Phone" columns.');
        } 
      }
      await ListItem.deleteMany({});
      
      if (items.length === 0) {
        return { message: 'File is empty. No items to distribute.' };
      }

      const totalItems = items.length;
      const itemsPerAgent = Math.floor(totalItems / agents.length);
      const remainder = totalItems % agents.length;

      const itemsToSave = [];
      let itemOffset = 0;

      
      agents.forEach((agent, index) => {
        // The first 'remainder' agents get an extra item
        const itemsToAssignCount = itemsPerAgent + (index < remainder ? 1 : 0);
        const itemsForThisAgent = items.slice(itemOffset, itemOffset + itemsToAssignCount);

        itemsForThisAgent.forEach(item => {
          itemsToSave.push({ firstName: item.FirstName, phone: item.Phone, notes: item.Notes || '', assignedTo: agent._id });
        });

        itemOffset += itemsToAssignCount;
      });
      

      if (itemsToSave.length > 0) {
        await ListItem.insertMany(itemsToSave);
      }

      return { message: 'File processed and items distributed successfully.' };
    };

    if (ext === '.csv') {
      // Wrap the stream processing in a Promise to handle async operations correctly
      await new Promise((resolve, reject) => {
        fs.createReadStream(req.file.path)
          .pipe(csv())
          .on('data', (data) => results.push(data))
          .on('error', (err) => { // Handle stream errors
              console.error('Stream Error:', err);
              reject(new Error('Error reading CSV file.'));
          })
          .on('end', async () => {
            try {
              const result = await processAndDistribute(results);
              res.status(result.message.startsWith('File is empty') ? 200 : 201).json(result);
              resolve();
            } catch (processError) {
               console.error('Error during processAndDistribute:', processError);
               res.status(400).json({ message: processError.message || 'Server error while processing file data.' });
               reject(processError); // Reject to signal an error occurred
            }
          });
      });
    }
  } catch (error) {
    console.error('Error processing CSV:', error);
    // Ensure a response is sent on unexpected errors, even if another response was partially sent.
    if (!res.headersSent) {
      res.status(500).json({ message: error.message || 'Server error while processing file.' });
    }
  } finally {
    // Centralized cleanup: This ensures the file is deleted after the response is sent or an error is handled.
    if (filePath && fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};
export const getDistributedLists = async (req, res) => {
  try {
    const lists = await ListItem.find().populate('assignedTo', 'name email');
    // Group items by agent
    const groupedByAgent = lists.reduce((acc, item) => {
      const agentId = item.assignedTo._id.toString();
      if (!acc[agentId]) {
        acc[agentId] = { agent: item.assignedTo, items: [] };
      }
      acc[agentId].items.push(item);
      return acc;
    }, {});

    res.json(Object.values(groupedByAgent));
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching lists.' });
  }
};