'use strict';
const modal=document.querySelector('.modal');
const overlay=document.querySelector('.overlay');
const btnCloseModal=document.querySelector('.close-modal');
const btnsOpenModal=document.querySelectorAll('.show-modal');

//Function for opening the Modal
const openModal=function(){
 modal.classList.remove('hidden');
 overlay.classList.remove('hidden');
}

//Function for closing the modal
const closemodal=function(){
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}
for(let i=0; i<btnsOpenModal.length;i++){
    btnsOpenModal[i].addEventListener('click', openModal)
}

btnCloseModal.addEventListener('click', closemodal);
overlay.addEventListener('click',closemodal);

//Add an event listener when the Escape key is pressed
document.addEventListener('keydown',function(q){
if(q.key === 'Escape' && !modal.classList.contains('hidden'))
    closemodal();
})    
