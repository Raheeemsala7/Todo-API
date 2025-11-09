import React from 'react'

const authLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4'>
            <div className="w-full max-w-md">
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-8 shadow-2xl">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default authLayout