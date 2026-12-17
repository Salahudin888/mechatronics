
import type { ServerFunctionClient } from 'payload'
import type { ReactNode } from 'react'

import '@payloadcms/next/css'

import config from '@payload-config'

import {
  
  handleServerFunctions,
  RootLayout,
} from '@payloadcms/next/layouts'

import { importMap } from './admin/importMap.js'



type Args = {
  children: ReactNode
}

// Handle server-side actions requested by the Payload admin panel
const serverFunction: ServerFunctionClient = async (args) => {
  'use server'

  return handleServerFunctions({
    ...args,
    config,
    importMap,
  })
}

// Render Payload's admin interface with its own layout
const Layout = ({ children }: Args) => (
  <RootLayout
    config={config}
    importMap={importMap}
    serverFunction={serverFunction}
  >
    {children}
  </RootLayout>
)

export default Layout
