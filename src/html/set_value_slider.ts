import manager from '../web_audio/manager.ts'
import { CHORUS_WET, REVERB_WET, CHORUS_DEPTH } from '../web_audio/parameters.ts'

export default function set_value_slider(value :number, input: HTMLInputElement, slider: HTMLInputElement, scale = 10){
    input.min   = (0).toString();
    input.step  = Math.min(0.01*scale * value, value).toString();
    input.max   = (scale * value).toString();
    input.value = value.toString();
    
    slider.min   = (0).toString();
    slider.step  = Math.min(0.01*scale * value, value).toString();
    slider.max   = (scale * value).toString();
    slider.value = value.toString();
    
    input.addEventListener('change', ()=>{ slider.value = input.value; });
    slider.addEventListener('change', ()=>{ input.value = slider.value; });
}

document.getElementById('wave-form')?.addEventListener('change', (e)=>{
    if( manager.player ) manager.player.chorus.set_waveform((e.target as HTMLSelectElement).value as OscillatorType);
});

