export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // In a real app, you would save this to a database
    // For now, we'll just log it
    console.log('Contact message received:', data)
    
    // Send email notification
    // You would use a service like SendGrid, Nodemailer, etc.
    
    return Response.json(
      { success: true, message: 'Message sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact:', error)
    return Response.json(
      { success: false, error: 'Failed to process message' },
      { status: 500 }
    )
  }
}
