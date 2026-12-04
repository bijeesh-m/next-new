import React from 'react'
import Header from '@/components/Header'

const layout = ({ children }: LayoutProps<"/">) => {
    return (
        <div>
            <Header />
            {children}
        </div>
    )
}

export default layout