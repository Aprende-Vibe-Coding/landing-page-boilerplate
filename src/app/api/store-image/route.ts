import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { imageData } = await request.json();
    
    if (!imageData) {
      console.error('No image data provided');
      return NextResponse.json(
        { error: 'No image data provided' },
        { status: 400 }
      );
    }

    // Instead of storing, just validate and return the image data
    // This keeps the image only in the browser
    console.log('Image data received and validated (not stored)');
    
    return NextResponse.json({ 
      success: true, 
      imageData // Return the same data back to browser
    });
  } catch (error) {
    console.error('Error processing image:', error);
    return NextResponse.json(
      { error: 'Failed to process image', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
} 