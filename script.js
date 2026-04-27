// This part will enable draggable and editable text functionality
let selectedElement = null;

// Allow all text layers and logo to be draggable and editable
const elementsToDrag = ["#preview-canvas", "#brand-logo", "#host-name-1", "#host-name-2", "#redpacket-start-time", "#generated-themes"];

function makeElementDraggable(elementId) {
  const element = document.querySelector(elementId);
  element.addEventListener("mousedown", onMouseDown);

  function onMouseDown(event) {
    selectedElement = element;
    const shiftX = event.clientX - selectedElement.getBoundingClientRect().left;
    const shiftY = event.clientY - selectedElement.getBoundingClientRect().top;

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);

    function onMouseMove(event) {
      selectedElement.style.position = 'absolute';
      selectedElement.style.left = event.clientX - shiftX + 'px';
      selectedElement.style.top = event.clientY - shiftY + 'px';
    }

    function onMouseUp() {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    }
  }
}

// Call this to make each text editable and draggable
elementsToDrag.forEach(makeElementDraggable);

// Function to allow text editing
function enableTextEditing() {
  const textElements = document.querySelectorAll('.editable');
  textElements.forEach((el) => {
    el.addEventListener('dblclick', function () {
      const currentText = el.innerText;
      const newText = prompt("编辑文本", currentText);
      if (newText !== null) {
        el.innerText = newText;
      }
    });
  });
}

// Call function to enable text editing on page load
enableTextEditing();
