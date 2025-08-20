import { Request, Response } from 'express';
import prisma from '../config/prisma.js';

// Get all classes
export const getClasses = async (req: Request, res: Response) => {
  try {
    const classes = await prisma.class.findMany({
      select: {
        uuid: true,
        name: true,
        division: {
          select: {
            uuid: true,
            name: true,
          },
        },
        mentor: {
          select: {
            uuid: true,
            fullname: true,
            email: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    return res.status(200).json({
      success: true,
      data: classes,
      message: 'Classes retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching classes:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Get class by UUID
export const getClassById = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    const classData = await prisma.class.findUnique({
      where: { uuid },
      select: {
        uuid: true,
        name: true,
        division: {
          select: {
            uuid: true,
            name: true,
          },
        },
        mentor: {
          select: {
            uuid: true,
            fullname: true,
            email: true,
          },
        },
        schedules: {
          select: {
            uuid: true,
            date: true,
            note: true,
            session: {
              select: {
                uuid: true,
                name: true,
                startTime: true,
                endTime: true,
              },
            },
          },
          orderBy: {
            date: 'asc',
          },
        },
      },
    });

    if (!classData) {
      return res.status(404).json({
        success: false,
        message: 'Class not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: classData,
      message: 'Class retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching class:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Create new class
export const createClass = async (req: Request, res: Response) => {
  try {
    const { name, divisionUuid, mentorUuid } = req.body;

    if (!name || !divisionUuid || !mentorUuid) {
      return res.status(400).json({
        success: false,
        message: 'Class name, division UUID, and mentor UUID are required',
      });
    }

    // Get division and mentor IDs from UUIDs
    const division = await prisma.division.findUnique({
      where: { uuid: divisionUuid },
      select: { id: true },
    });

    const mentor = await prisma.user.findUnique({
      where: { uuid: mentorUuid },
      select: { id: true },
    });

    if (!division) {
      return res.status(400).json({
        success: false,
        message: 'Division not found',
      });
    }

    if (!mentor) {
      return res.status(400).json({
        success: false,
        message: 'Mentor not found',
      });
    }

    const classData = await prisma.class.create({
      data: {
        name,
        divisionId: division.id,
        mentorId: mentor.id,
      },
      select: {
        uuid: true,
        name: true,
        division: {
          select: {
            uuid: true,
            name: true,
          },
        },
        mentor: {
          select: {
            uuid: true,
            fullname: true,
            email: true,
          },
        },
      },
    });

    return res.status(201).json({
      success: true,
      data: classData,
      message: 'Class created successfully',
    });
  } catch (error) {
    console.error('Error creating class:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Update class
export const updateClass = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const { name, divisionUuid, mentorUuid } = req.body;

    const updateData: any = {};
    if (name) updateData.name = name;

    if (divisionUuid) {
      const division = await prisma.division.findUnique({
        where: { uuid: divisionUuid },
        select: { id: true },
      });
      if (!division) {
        return res.status(400).json({
          success: false,
          message: 'Division not found',
        });
      }
      updateData.divisionId = division.id;
    }

    if (mentorUuid) {
      const mentor = await prisma.user.findUnique({
        where: { uuid: mentorUuid },
        select: { id: true },
      });
      if (!mentor) {
        return res.status(400).json({
          success: false,
          message: 'Mentor not found',
        });
      }
      updateData.mentorId = mentor.id;
    }

    const classData = await prisma.class.update({
      where: { uuid },
      data: updateData,
      select: {
        uuid: true,
        name: true,
        division: {
          select: {
            uuid: true,
            name: true,
          },
        },
        mentor: {
          select: {
            uuid: true,
            fullname: true,
            email: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      data: classData,
      message: 'Class updated successfully',
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('Record to update not found')) {
      return res.status(404).json({
        success: false,
        message: 'Class not found',
      });
    }

    console.error('Error updating class:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Delete class
export const deleteClass = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    // Check if class has related data
    const classWithRelations = await prisma.class.findUnique({
      where: { uuid },
      include: {
        schedules: true,
      },
    });

    if (!classWithRelations) {
      return res.status(404).json({
        success: false,
        message: 'Class not found',
      });
    }

    if (classWithRelations.schedules.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete class with existing schedules',
      });
    }

    await prisma.class.delete({
      where: { uuid },
    });

    return res.status(200).json({
      success: true,
      message: 'Class deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting class:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
