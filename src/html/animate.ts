import manager from '../web_audio/manager.ts'

function animate(){
    const player = manager.player;
    manager.master_gain.gain.value = Number((document.getElementById('volume') as HTMLInputElement).value);

    const context = manager.context;
    (document.getElementById('audio_time') as HTMLInputElement).value = String(Math.floor(context.currentTime*100)/100);
    (document.getElementById('audio_status') as HTMLInputElement).innerHTML = String(context.state);
    (document.getElementById('base_latency') as HTMLInputElement).value = String(context.baseLatency);
    (document.getElementById('output_latency') as HTMLInputElement).value = String(context.outputLatency);
    
    if( player ){	
        player.reverb.output.gain.value = Number((document.getElementById('reverb-wet') as HTMLInputElement).value);
        player.chorus.output.gain.value = Number((document.getElementById('chorus-wet') as HTMLInputElement).value);
        player.chorus.set_depth(Number((document.getElementById('chorus-depth') as HTMLInputElement).value));
	
	if( player && player.events[player.index] ){
            const time = manager.context.currentTime + player.time_offset;
            (document.getElementById('play_time') as HTMLInputElement).value = (Math.round(100*time)/100).toString();
	}
    }
    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
