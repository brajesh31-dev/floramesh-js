// The lab must stop presenting a loading state when no renderer can initialize.
export async function startGraphics(start, onUnavailable) {
  try {
    return {ready:true,value:await start()}
  } catch(error) {
    onUnavailable(error)
    return {ready:false}
  }
}

export function showGraphicsUnavailable(status, error, forceWebGL, canvas) {
  if (!status) {
    status=document.createElement('p')
    status.style.cssText='position:fixed;inset:25% 1rem auto;margin:auto;max-width:30rem;padding:1rem;background:#172920;color:white;z-index:10'
    document.body.append(status)
  }
  status.setAttribute('role','status')
  status.textContent=forceWebGL
    ? 'This browser could not start WebGL 2. Try the default graphics mode or use a browser with graphics acceleration.'
    : 'This browser could not start the 3D preview. Try a browser with WebGPU or WebGL 2 and graphics acceleration.'
  status.hidden=false
  canvas?.remove()
  for(const control of document.querySelectorAll('button,input,select'))control.disabled=true
  console.warn('FloraMesh graphics initialization did not complete.',error)
}
