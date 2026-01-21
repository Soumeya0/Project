document.addEventListener('DOMContentLoaded', function() {
    // 1. GET ELEMENTS
    const addButton = document.querySelector('.add-button');
    const checklist = document.querySelector('.checklist');
    
    // 2. FUNCTION TO CREATE A NEW EMPTY ITEM
    function createNewItem() {
        const newItem = document.createElement('li');
        
        // Add animation
        newItem.style.animation = 'slideIn 0.5s ease-out';
        
        // Create HTML for the new item
        newItem.innerHTML = `
            <label class="check-item">
                <input type="checkbox" class="cute-checkbox">
                <span class="checkmark"><i class="fas fa-check"></i></span>
                <input type="text" class="cute-input" placeholder="✨ Type your task here...">
            </label>
        `;
        
        // Add to checklist
        checklist.appendChild(newItem);
        
        // Update progress
        updateProgress();
        
        // Focus on the new input field
        setTimeout(() => {
            newItem.querySelector('.cute-input').focus();
        }, 100);
        
        return newItem;
    }
    
    // 3. ADD BUTTON CLICK EVENT
    addButton.addEventListener('click', function() {
        const itemCount = document.querySelectorAll('.checklist li').length;
        
        // Create new item
        createNewItem();
        
        // Change button text after first item
        if (itemCount === 0) {
            addButton.innerHTML = '<i class="fas fa-plus-circle"></i> Add Another Task';
        }
    });
    
    // 4. CHECKBOX CHANGE EVENT
    checklist.addEventListener('change', function(e) {
        if (e.target.classList.contains('cute-checkbox')) {
            updateProgress();
            
            // Animation when checked
            if (e.target.checked) {
                const checkmark = e.target.nextElementSibling;
                checkmark.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    checkmark.style.transform = 'scale(1)';
                }, 300);
            }
        }
    });
    
    // 5. ENTER KEY TO ADD NEW ITEM
    checklist.addEventListener('keypress', function(e) {
        if (e.target.classList.contains('cute-input') && e.key === 'Enter') {
            addButton.click();
        }
    });
    
    // 6. DELETE ITEM ON DOUBLE CLICK (Optional feature)
    checklist.addEventListener('dblclick', function(e) {
        if (e.target.classList.contains('cute-input') || 
            e.target.classList.contains('check-item') ||
            e.target.classList.contains('checkmark')) {
            
            const li = e.target.closest('li');
            if (li && confirm("Delete this task?")) {
                li.style.animation = 'slideIn 0.5s ease-out reverse';
                setTimeout(() => {
                    li.remove();
                    updateProgress();
                    
                    // Reset button text if no items left
                    if (document.querySelectorAll('.checklist li').length === 0) {
                        addButton.innerHTML = '<i class="fas fa-plus-circle"></i> Add Your First Task';
                    }
                }, 300);
            }
        }
    });
    
    // 7. UPDATE PROGRESS FUNCTION
    function updateProgress() {
        const checkboxes = document.querySelectorAll('.cute-checkbox');
        const checked = document.querySelectorAll('.cute-checkbox:checked');
        const progressBar = document.querySelector('.progress-bar');
        const progressText = document.querySelector('.progress span');
        const encouragement = document.querySelector('.encouragement');
        
        // Calculate percentage
        let percentage = 0;
        if (checkboxes.length > 0) {
            percentage = (checked.length / checkboxes.length) * 100;
        }
        
        // Update progress bar
        progressBar.style.width = percentage + '%';
        
        // Update progress text
        progressText.textContent = checked.length + '/' + checkboxes.length + ' tasks completed';
        
        // Update encouragement message
        if (checkboxes.length === 0) {
            encouragement.textContent = "Start by adding a task! ✨";
            encouragement.style.color = "#ff6b9d";
        } else if (percentage === 100 && checkboxes.length > 0) {
            encouragement.textContent = "All done! Amazing! 🎉";
            encouragement.style.color = "#4cd964";
        } else {
            const messages = [
                "You're doing great! 💪",
                "Keep going! 🌟",
                "Making progress! ✨",
                "You got this! 🎯",
                "Fantastic! ⭐",
                "Awesome work! 🌈"
            ];
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            encouragement.textContent = randomMsg;
            encouragement.style.color = "#ff6b9d";
        }
    }
    
    // 8. SAVE TO LOCAL STORAGE (Optional - pour sauvegarder)
    function saveToLocalStorage() {
        const items = [];
        document.querySelectorAll('.checklist li').forEach(li => {
            const text = li.querySelector('.cute-input').value;
            const checked = li.querySelector('.cute-checkbox').checked;
            items.push({ text, checked });
        });
        localStorage.setItem('cuteChecklist', JSON.stringify(items));
    }
    
    // 9. LOAD FROM LOCAL STORAGE (Optional - pour charger les données)
    function loadFromLocalStorage() {
        const saved = localStorage.getItem('cuteChecklist');
        if (saved) {
            const items = JSON.parse(saved);
            items.forEach(item => {
                const newItem = createNewItem();
                newItem.querySelector('.cute-input').value = item.text;
                if (item.checked) {
                    newItem.querySelector('.cute-checkbox').checked = true;
                    newItem.querySelector('.cute-checkbox').dispatchEvent(new Event('change'));
                }
            });
            
            if (items.length > 0) {
                addButton.innerHTML = '<i class="fas fa-plus-circle"></i> Add Another Task';
            }
        }
    }
    
    // 10. SAVE WHEN USER TYPES OR CHECKS
    checklist.addEventListener('input', function(e) {
        if (e.target.classList.contains('cute-input')) {
            saveToLocalStorage();
        }
    });
    
    checklist.addEventListener('change', function(e) {
        if (e.target.classList.contains('cute-checkbox')) {
            saveToLocalStorage();
        }
    });
    
    // 11. INITIALIZE
    // Si tu veux une liste vide à chaque fois, NE PAS appeler loadFromLocalStorage()
    // Si tu veux sauvegarder les données, décommente la ligne suivante:
    // loadFromLocalStorage();
    
    updateProgress();
    
    // 12. CLEAR ALL BUTTON (Optionnel - pour vider la liste)
    const clearButton = document.createElement('button');
    clearButton.className = 'clear-button';
    clearButton.innerHTML = '<i class="fas fa-trash"></i> Clear All';
    clearButton.style.cssText = `
        display: block;
        width: 100%;
        padding: 12px;
        background: linear-gradient(to right, #ff6b9d, #ff85a2);
        border: none;
        border-radius: 15px;
        color: white;
        font-size: 1rem;
        font-weight: bold;
        cursor: pointer;
        margin-top: 10px;
        transition: all 0.3s ease;
        font-family: 'Nunito', sans-serif;
    `;
    
    clearButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 5px 15px rgba(255, 107, 157, 0.4)';
    });
    
    clearButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
    
    clearButton.addEventListener('click', function() {
        if (document.querySelectorAll('.checklist li').length > 0) {
            if (confirm("Clear all tasks?")) {
                checklist.innerHTML = '';
                localStorage.removeItem('cuteChecklist');
                updateProgress();
                addButton.innerHTML = '<i class="fas fa-plus-circle"></i> Add Your First Task';
            }
        }
    });
    
    // Add clear button after add button
    addButton.parentNode.insertBefore(clearButton, addButton.nextSibling);
});