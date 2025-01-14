// import { changeLanguage, translate } from '@/localization'
import { toggleTheme } from '@/redux/slices/configSlice'
import { useAppDispatch } from '@/redux/store'
import { Button, Layout } from '@/ui-kit'
import testLogo from '@/assets/icons/add-contained.svg'

export default function App() {
  const dispatch = useAppDispatch()

  return (
    <Layout className='font-Poppins flex flex-col justify-center items-center gap-4 h-screen bg-gray-100'>
      {/* <Button
        className='p-5 text-2xl'
        onClick={() => {
          changeLanguage()
        }}
        text={translate.sample.changeBtn}
      /> */}
      <Button
        text='Save'
        color='primary'
        variant='contained'
        onClick={() => {
          dispatch(toggleTheme())
        }}
      />
      <Button text='Save' color='success' variant='outlined' />
      <Button text='Save' color='primary' variant='outlined' />
      <Button text='Save' color='primary' variant='outlined' disabled />
      <Button color='success' icon={<img width='24px' height='24px' src={testLogo} />} />
      <Button text='Save' />
      {/* <Button
        className='p-5 text-2xl'
        variant='outlined'
        onClick={() => {
          dispatch(toggleTheme())
        }}
        text={translate.components.button.toggletheme}
      />
      <Button
        className='p-5 text-2xl'
        variant='text'
        onClick={() => {
          dispatch(toggleTheme())
        }}
        text={translate.components.button.toggletheme}
      /> */}
    </Layout>
  )
}
