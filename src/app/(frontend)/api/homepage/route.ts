import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { NextResponse } from 'next/server'

export async function GET(): Promise<Response> {
  try {
    const payload = await getPayload({ config: configPromise })

    // Find the page with isHomepage set to true
    const result = await payload.find({
      collection: 'pages',
      where: {
        isHomepage: {
          equals: true,
        },
        _status: {
          equals: 'published',
        },
      },
      limit: 1,
      pagination: false,
    })

    const homepage = result.docs?.[0] || null

    if (!homepage) {
      return NextResponse.json(
        { error: 'No homepage found' },
        { status: 404 },
      )
    }

    return NextResponse.json(homepage)
  } catch (error) {
    console.error('Error fetching homepage:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    )
  }
}

