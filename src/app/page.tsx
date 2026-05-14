import { auth } from '@/auth'
import AdminDashboard from '@/components/AdminDashboard'
import DeliveryBoy from '@/components/DeliveryBoy'
import EditRoleMobile from '@/components/EditRoleMobile'
import Navbar from '@/components/Navbar'
import UserDashboard from '@/components/UserDashboard'
import connectDB from '@/lib/db'
import User from '@/models/user.model'
import { redirect } from 'next/navigation'


const Home =async () => {
  await connectDB()
  const session = await auth()
  const user = await User.findById(session?.user?.id)
  if(!user){
    redirect('/login')
  }

  const inComplete = !user.mobile || !user.role || (!user.mobile && user.role=='user')
  if(inComplete){
    return <EditRoleMobile/>
  }

  const plainUser = JSON.parse(JSON.stringify(user))








  return (
    <>
      <Navbar user={plainUser}/>

      {user.role=='user' ?<UserDashboard/>:user.role=='admin'? <AdminDashboard/>:<DeliveryBoy/>}
    </>
  )
}

export default Home