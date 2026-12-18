import type { Note } from '../midi/types.ts'
import manager from '../web_audio/manager.ts'
import calc_time from '../web_audio/calc_time.ts'

import { time_bar } from './sequencer/draw.ts'

const set_x_at_time_bar = (x :number) =>{
    const wrap = document.getElementById('svg-wrap');
    time_bar.setAttribute('x1', (x).toString());
    time_bar.setAttribute('x2', (x).toString())
    wrap!.scrollLeft = x;
}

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

	if( manager.finished ){
            const max_tick = player?.events.reduce((v, a) => Math.max(a.tick, (a as Note).endTick ? (a as Note).endTick : 0, v), 0);
            set_x_at_time_bar(max_tick ? 0.1*max_tick : 0);
	}
	else if( !manager.onplaying ) set_x_at_time_bar(0);
	else if( player && player.events[player.index] ){
            const time = manager.context.currentTime + player.time_offset;
            (document.getElementById('play_time') as HTMLInputElement).value = (Math.round(100*time)/100).toString();
            let tick = 0;
            while( calc_time(tick, player.time_table) < time ) tick++;
            set_x_at_time_bar(0.1*tick);	    
	}
    }
    requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
