import {createRoot} from 'react-dom/client'
import {createTheme,ThemeProvider} from '@mui/material/styles'
import App from './App'
import './index.css'

const atelier=createTheme({
 palette:{mode:'dark',primary:{main:'#e5c192'},background:{default:'#101312',paper:'#1c1e1b'},text:{primary:'#fff8ed',secondary:'#d4cec4'}},
 typography:{fontFamily:'Manrope, sans-serif',button:{textTransform:'none',letterSpacing:'.035em',fontWeight:600}},
 shape:{borderRadius:1},
 components:{
  MuiButton:{defaultProps:{disableElevation:true}},
  MuiTab:{styleOverrides:{root:{minWidth:65,fontSize:13}}},
  MuiTooltip:{styleOverrides:{tooltip:{fontSize:12,backgroundColor:'#20221f',color:'#fff7e9'}}}
 }
})
createRoot(document.getElementById('root')!).render(<ThemeProvider theme={atelier}><App/></ThemeProvider>)
