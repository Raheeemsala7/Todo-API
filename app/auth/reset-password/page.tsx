import ResetPassword from '@/components/reset-password'
import { Suspense } from 'react'


const page = () => {



    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResetPassword />
        </Suspense>
    )
}

export default page