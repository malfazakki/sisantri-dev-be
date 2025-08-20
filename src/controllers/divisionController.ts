import { Request, Response } from 'express';
import prisma from '../config/prisma.js';

// Get all divisions
export const getDivisions = async (req: Request, res: Response) => {
  try {
    const divisions = await prisma.division.findMany({
      select: {
        uuid: true,
        name: true,
        classes: {
          select: {
            uuid: true,
            name: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });

    return res.status(200).json({
      success: true,
      data: divisions,
      message: 'Divisions retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching divisions:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Get division by UUID
export const getDivisionById = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    const division = await prisma.division.findUnique({
      where: { uuid },
      select: {
        uuid: true,
        name: true,
        classes: {
          select: {
            uuid: true,
            name: true,
          },
        },
      },
    });

    if (!division) {
      return res.status(404).json({
        success: false,
        message: 'Division not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: division,
      message: 'Division retrieved successfully',
    });
  } catch (error) {
    console.error('Error fetching division:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Create new division
export const createDivision = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Division name is required',
      });
    }

    const division = await prisma.division.create({
      data: { name },
      select: {
        uuid: true,
        name: true,
      },
    });

    return res.status(201).json({
      success: true,
      data: division,
      message: 'Division created successfully',
    });
  } catch (error) {
    console.error('Error creating division:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Update division
export const updateDivision = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Division name is required',
      });
    }

    const division = await prisma.division.update({
      where: { uuid },
      data: { name },
      select: {
        uuid: true,
        name: true,
      },
    });

    return res.status(200).json({
      success: true,
      data: division,
      message: 'Division updated successfully',
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('Record to update not found')) {
      return res.status(404).json({
        success: false,
        message: 'Division not found',
      });
    }

    console.error('Error updating division:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Delete division
export const deleteDivision = async (req: Request, res: Response) => {
  try {
    const { uuid } = req.params;

    // Check if division has classes
    const divisionWithClasses = await prisma.division.findUnique({
      where: { uuid },
      include: { classes: true },
    });

    if (!divisionWithClasses) {
      return res.status(404).json({
        success: false,
        message: 'Division not found',
      });
    }

    if (divisionWithClasses.classes.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete division with existing classes',
      });
    }

    await prisma.division.delete({
      where: { uuid },
    });

    return res.status(200).json({
      success: true,
      message: 'Division deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting division:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
