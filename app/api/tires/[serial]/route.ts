// app/api/tires/[serial]/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { getTireDetailById, mockTireData } from '@/lib/tire-detail-data';

export async function GET(
  request: NextRequest,
  { params }: { params: { serial: string } }
) {
  try {
    const { serial } = params;
    
    if (!serial) {
      return NextResponse.json(
        { error: 'Serial number is required' },
        { status: 400 }
      );
    }

    const tireData = getTireDetailById(serial);
    
    if (!tireData) {
      return NextResponse.json(
        { error: 'Tire not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(tireData);
  } catch (error) {
    console.error('Error fetching tire data:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { serial: string } }
) {
  try {
    const { serial } = params;
    const updates = await request.json();
    
    if (!serial) {
      return NextResponse.json(
        { error: 'Serial number is required' },
        { status: 400 }
      );
    }

    const existingTire = getTireDetailById(serial);
    
    if (!existingTire) {
      return NextResponse.json(
        { error: 'Tire not found' },
        { status: 404 }
      );
    }

    // In a real application, this would update the database
    // For now, we'll just simulate the update
    const updatedTire = {
      ...existingTire,
      ...updates,
      updatedAt: new Date().toISOString()
    };

    // Update the mock data (in real app, update database)
    mockTireData[serial] = updatedTire;

    return NextResponse.json(updatedTire);
  } catch (error) {
    console.error('Error updating tire data:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { serial: string } }
) {
  try {
    const { serial } = params;
    
    if (!serial) {
      return NextResponse.json(
        { error: 'Serial number is required' },
        { status: 400 }
      );
    }

    const existingTire = getTireDetailById(serial);
    
    if (!existingTire) {
      return NextResponse.json(
        { error: 'Tire not found' },
        { status: 404 }
      );
    }

    // In a real application, this would delete from database
    // For now, we'll just simulate the deletion
    delete mockTireData[serial];

    return NextResponse.json({ message: 'Tire deleted successfully' });
  } catch (error) {
    console.error('Error deleting tire data:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Get all tire serials for search/autocomplete
export async function HEAD(request: NextRequest) {
  try {
    const serials = Object.keys(mockTireData);
    return new NextResponse(null, {
      status: 200,
      headers: {
        'X-Tire-Count': serials.length.toString(),
        'X-Tire-Serials': serials.join(',')
      }
    });
  } catch (error) {
    return new NextResponse(null, { status: 500 });
  }
}