import AdminSidebar from '@/components/admin/AdminSidebar'
import React from 'react'

const layout = ({ children }: LayoutProps<"/admin">) => {
    return (
        <div className=' flex'>
            <AdminSidebar />
            <div className=' flex-1 bg-amber-300'>
                {children}

            </div>
        </div>
    )
}

export default layout