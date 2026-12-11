export default function set_checkbox_display(input: HTMLInputElement, elem: HTMLElement, checked=true){
//    console.log(input, elem);
    input.checked = checked;
    input.addEventListener('change', ()=>{
		elem.style.display = input.checked ?'block' : 'none';
    });
    input.dispatchEvent(new Event('change'));
}
