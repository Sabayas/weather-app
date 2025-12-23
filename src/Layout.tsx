import  { type PropsWithChildren } from 'react'
import Header from './pages/Header'


const layout = ({children}: PropsWithChildren) => {
  return (
    <div className='bg-gradient-to-bt from-background to-muted'>
        <Header></Header>
        <main className='min-h-screen container mx-auto px-4 py-8'></main>
        {children}
        <footer className='border-t backdrop-blur py-12 supports-backdrop-filter:bg-background/60'>
        <div className='container mx-auto px-4 text-center text-gray-400'>
          <p>Made by Saba Yasmin</p></div></footer>
        </div>
  )
}

export default layout