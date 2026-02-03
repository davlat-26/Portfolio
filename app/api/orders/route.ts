let orders: any[] = []

export async function GET() {
  try {
    return Response.json({ success: true, orders }, { status: 200 })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return Response.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const newOrder = {
      id: Date.now().toString(),
      ...data,
      createdAt: new Date().toISOString(),
    }
    
    orders.push(newOrder)
    console.log('Order created:', newOrder)
    
    return Response.json(
      { success: true, message: 'Order created successfully', order: newOrder },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating order:', error)
    return Response.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json()
    const { id, status } = data
    
    const orderIndex = orders.findIndex((o) => o.id === id)
    if (orderIndex === -1) {
      return Response.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      )
    }
    
    orders[orderIndex].status = status
    console.log('Order updated:', orders[orderIndex])
    
    return Response.json(
      { success: true, order: orders[orderIndex] },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error updating order:', error)
    return Response.json(
      { success: false, error: 'Failed to update order' },
      { status: 500 }
    )
  }
}
