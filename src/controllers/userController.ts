import { Request, Response } from 'express';
import prisma from '../config/prisma.js';

// Get all users
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        uuid: true,
        fullname: true,
        email: true,
        phone: true,
        address: true,
        roles: {
          select: {
            role: {
              select: {
                uuid: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: {
        fullname: 'asc',
      },
    });

    return res.status(200).json({
      success: true,
      data: users,
      message: 'Users retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Get user by UUID
export const getUserById = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    const user = await prisma.user.findUnique({
      where: { uuid },
      select: {
        uuid: true,
        fullname: true,
        email: true,
        phone: true,
        address: true,
        roles: {
          select: {
            role: {
              select: {
                uuid: true,
                name: true,
              },
            },
          },
        },
        mentorOf: {
          select: {
            uuid: true,
            name: true,
            division: {
              select: {
                uuid: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: user,
      message: 'User retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Create new user
export const createUser = async (req: Request, res: Response) => {
  try {
    const { fullname, email, password, phone, address, roleIds } = req.body;

    if (!fullname || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Fullname, email, and password are required',
      });
    }

    const user = await prisma.user.create({
      data: {
        fullname,
        email,
        password, // Note: Should hash password in production
        phone,
        address,
        roles: roleIds
          ? {
              create: roleIds.map((roleId: number) => ({
                role: {
                  connect: { id: roleId },
                },
              })),
            }
          : undefined,
      },
      select: {
        uuid: true,
        fullname: true,
        email: true,
        phone: true,
        address: true,
      },
    });

    return res.status(201).json({
      success: true,
      data: user,
      message: 'User created successfully',
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('Unique constraint')) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists',
      });
    }

    console.error('Error creating user:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Update user
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const { fullname, email, phone, address, roleIds } = req.body;

    const updateData: any = {};
    if (fullname) updateData.fullname = fullname;
    if (email) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;
    if (address !== undefined) updateData.address = address;

    const user = await prisma.user.update({
      where: { uuid },
      data: updateData,
      select: {
        uuid: true,
        fullname: true,
        email: true,
        phone: true,
        address: true,
      },
    });

    return res.status(200).json({
      success: true,
      data: user,
      message: 'User updated successfully',
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('Record to update not found')) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    console.error('Error updating user:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Delete user
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    // Check if user has related data
    const userWithRelations = await prisma.user.findUnique({
      where: { uuid },
      include: {
        mentorOf: true,
        attendances: true,
        roles: true,
      },
    });

    if (!userWithRelations) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (userWithRelations.mentorOf.length > 0 || userWithRelations.attendances.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete user with existing relationships',
      });
    }

    // Delete user roles first
    if (userWithRelations.roles.length > 0) {
      await prisma.userRole.deleteMany({
        where: { userId: userWithRelations.id },
      });
    }

    await prisma.user.delete({
      where: { uuid },
    });

    return res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
