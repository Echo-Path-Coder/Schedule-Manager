function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.date');
    screens.forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // Show the chosen screen
    const targetScreen = document.getElementById(screenId);
    targetScreen.classList.remove('hidden');
    targetScreen.classList.add('active');
}

function showMenu(screenId){
  const menus = document.querySelectorAll('.menu');
  menus.forEach(menu => {
        menu.classList.remove('active');
        menu.classList.add('hidden');
    });

  //Show the target menu
  const targetMenu = document.getElementById(screenId)
  if (targetMenu) {
    targetMenu.classList.toggle('hidden');
  targetMenu.classList.toggle('active');
  
}
}

function toggleForm(formId, status){
  const targetForm = document.getElementById(formId)
  if(status){
    targetForm.showModal()
  }
  else{
    targetForm.close()
  }

}