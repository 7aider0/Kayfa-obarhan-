import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { SearchIcon } from 'lucide-react'
import React from 'react'

export default function UnderDevelopment() {
    return (
    <div className='w-full h-screen flex-center'>
      <Empty className='bg-card p-5 max-w-fit! py-15 shadow-md'>
      <EmptyHeader>
         <EmptyMedia variant="icon">
          <FontAwesomeIcon icon={faTriangleExclamation} className='text-5xl mb-5'/>
        </EmptyMedia>
        <EmptyTitle>Oops! This Page Isn't Ready Yet</EmptyTitle>
        <EmptyDescription>
          The page you're trying to access is still under development.
             Check back soon!
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <InputGroup className="sm:w-3/4">
          <InputGroupInput placeholder="Try searching for pages..." />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <kbd>/</kbd>
          </InputGroupAddon>
        </InputGroup>
        <EmptyDescription>
          Need help? <a href="#">Contact support</a>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
    </div>
  )
}
