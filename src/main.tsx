import React from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/jetbrains-mono/400.css';
import App from './App';
import './styles.css';
class Boundary extends React.Component<{children:React.ReactNode},{error:boolean}>{state={error:false};static getDerivedStateFromError(){return {error:true};}render(){return this.state.error?<div className="content-page"><h1>Không thể mở không gian 3D.</h1><p>Kiểm tra WebGL và bật tăng tốc đồ họa trong trình duyệt.</p><button onClick={()=>location.reload()}>Tải lại CubeLab</button></div>:this.props.children;}}
createRoot(document.getElementById('root')!).render(<Boundary><App/></Boundary>);
