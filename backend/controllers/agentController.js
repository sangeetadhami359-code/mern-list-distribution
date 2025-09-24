import User from '../models/User.js';

// @desc    Create a new agent
// @route   POST /api/agents
// @access  Private/Admin
export const createAgent = async (req, res) => {
  const { name, email, mobileNumber, password } = req.body;

  try {
    const agentExists = await User.findOne({ email });

    if (agentExists) {
      return res.status(400).json({ message: 'Agent already exists with this email' });
    }

    const agent = await User.create({
      name,
      email,
      mobileNumber,
      password,
      role: 'agent',
    });

    res.status(201).json({
      _id: agent._id,
      name: agent.name,
      email: agent.email,
      mobileNumber: agent.mobileNumber,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while creating agent' });
  }
};

// @desc    Get all agents
// @route   GET /api/agents
// @access  Private/Admin
export const getAgents = async (req, res) => {
  try {
    const agents = await User.find({ role: 'agent' }).select('-password');
    res.json(agents);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching agents' });
  }
};