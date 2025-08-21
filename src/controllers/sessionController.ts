import { Request, Response } from 'express';
import prisma from '../config/prisma.js';

// Get all sessions
export const getSessions = async (req: Request, res: Response) => {
  try {
    const sessions = await prisma.session.findMany({
      select: {
        uuid: true,
        name: true,
        startTime: true,
        endTime: true,
        _count: {
          select: {
            schedules: true,
          },
        },
      },
      orderBy: {
        startTime: 'asc',
      },
    });

    return res.status(200).json({
      success: true,
      data: sessions,
      message: 'Sessions retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Get session by UUID
export const getSessionById = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    const session = await prisma.session.findUnique({
      where: { uuid },
      select: {
        uuid: true,
        name: true,
        startTime: true,
        endTime: true,
        schedules: {
          select: {
            uuid: true,
            date: true,
            note: true,
            class: {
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
          orderBy: {
            date: 'asc',
          },
        },
        _count: {
          select: {
            schedules: true,
          },
        },
      },
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: session,
      message: 'Session retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching session:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Create new session
export const createSession = async (req: Request, res: Response) => {
  try {
    const { name, startTime, endTime } = req.body;

    if (!name || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: 'Session name, start time, and end time are required',
      });
    }

    // Validate time format
    const startTimeDate = new Date(`2000-01-01T${startTime}`);
    const endTimeDate = new Date(`2000-01-01T${endTime}`);

    if (isNaN(startTimeDate.getTime()) || isNaN(endTimeDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid time format. Use HH:MM format (e.g., "08:00")',
      });
    }

    // Validate start time is before end time
    if (startTimeDate >= endTimeDate) {
      return res.status(400).json({
        success: false,
        message: 'Start time must be before end time',
      });
    }

    // Check for time conflicts with existing sessions
    const conflictingSession = await prisma.session.findFirst({
      where: {
        OR: [
          {
            AND: [{ startTime: { lte: startTimeDate } }, { endTime: { gt: startTimeDate } }],
          },
          {
            AND: [{ startTime: { lt: endTimeDate } }, { endTime: { gte: endTimeDate } }],
          },
          {
            AND: [{ startTime: { gte: startTimeDate } }, { endTime: { lte: endTimeDate } }],
          },
        ],
      },
    });

    if (conflictingSession) {
      return res.status(400).json({
        success: false,
        message: `Time conflict with existing session: ${conflictingSession.name}`,
      });
    }

    const session = await prisma.session.create({
      data: {
        name,
        startTime: startTimeDate,
        endTime: endTimeDate,
      },
      select: {
        uuid: true,
        name: true,
        startTime: true,
        endTime: true,
      },
    });

    return res.status(201).json({
      success: true,
      data: session,
      message: 'Session created successfully',
    });
  } catch (error) {
    console.error('Error creating session:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Update session
export const updateSession = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const { name, startTime, endTime } = req.body;

    const updateData: any = {};
    if (name) updateData.name = name;

    if (startTime || endTime) {
      if (startTime && endTime) {
        const startTimeDate = new Date(`2000-01-01T${startTime}`);
        const endTimeDate = new Date(`2000-01-01T${endTime}`);

        if (isNaN(startTimeDate.getTime()) || isNaN(endTimeDate.getTime())) {
          return res.status(400).json({
            success: false,
            message: 'Invalid time format. Use HH:MM format (e.g., "08:00")',
          });
        }

        if (startTimeDate >= endTimeDate) {
          return res.status(400).json({
            success: false,
            message: 'Start time must be before end time',
          });
        }

        updateData.startTime = startTimeDate;
        updateData.endTime = endTimeDate;
      } else {
        return res.status(400).json({
          success: false,
          message: 'Both start time and end time must be provided when updating time',
        });
      }
    }

    // Check for time conflicts with existing sessions (excluding current session)
    if (updateData.startTime && updateData.endTime) {
      const conflictingSession = await prisma.session.findFirst({
        where: {
          uuid: { not: uuid },
          OR: [
            {
              AND: [
                { startTime: { lte: updateData.startTime } },
                { endTime: { gt: updateData.startTime } },
              ],
            },
            {
              AND: [
                { startTime: { lt: updateData.endTime } },
                { endTime: { gte: updateData.endTime } },
              ],
            },
            {
              AND: [
                { startTime: { gte: updateData.startTime } },
                { endTime: { lte: updateData.endTime } },
              ],
            },
          ],
        },
      });

      if (conflictingSession) {
        return res.status(400).json({
          success: false,
          message: `Time conflict with existing session: ${conflictingSession.name}`,
        });
      }
    }

    const session = await prisma.session.update({
      where: { uuid },
      data: updateData,
      select: {
        uuid: true,
        name: true,
        startTime: true,
        endTime: true,
      },
    });

    return res.status(200).json({
      success: true,
      data: session,
      message: 'Session updated successfully',
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('Record to update not found')) {
      return res.status(404).json({
        success: false,
        message: 'Session not found',
      });
    }

    console.error('Error updating session:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Delete session
export const deleteSession = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    // Check if session has related schedules
    const sessionWithRelations = await prisma.session.findUnique({
      where: { uuid },
      include: {
        schedules: true,
      },
    });

    if (!sessionWithRelations) {
      return res.status(404).json({
        success: false,
        message: 'Session not found',
      });
    }

    if (sessionWithRelations.schedules.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete session with existing schedules',
      });
    }

    await prisma.session.delete({
      where: { uuid },
    });

    return res.status(200).json({
      success: true,
      message: 'Session deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting session:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
