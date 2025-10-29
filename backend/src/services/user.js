import User from "../models/user.js";


export const createUser = async (userData) => {
  try {
    const user = new User(userData);
    return await user.save();
  } catch (error) {
    throw new Error(`Error creating user: ${error.message}`);
  }
};


export const getAllUsers = async () => {
  try {
    return await User.find();
  } catch (error) {
    throw new Error(`Error fetching users: ${error.message}`);
  }
};


export const getUserById = async (id) => {
  try {
    const user = await User.findById(id);
    if (!user) throw new Error("User not found");
    return user;
  } catch (error) {
    throw new Error(`Error fetching user: ${error.message}`);
  }
};


export const updateUser = async (id, updateData) => {
  try {
    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!user) throw new Error("User not found");
    return user;
  } catch (error) {
    throw new Error(`Error updating user: ${error.message}`);
  }
};


export const deleteUser = async (id) => {
  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) throw new Error("User not found");
    return { message: "User deleted successfully" };
  } catch (error) {
    throw new Error(`Error deleting user: ${error.message}`);
  }
};
