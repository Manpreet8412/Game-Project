const textElement = document.getElementById('text')
const optionButtonsElement = document.getElementById('option-buttons')
// Global variable function 
let state = {}

// start game
function startGame() {
    state = {}
    showTextNode(1)
}
// show next node 
function showTextNode(textNodeIndex) {
    const textNode = textNodes.find(textNode => textNode.id === textNodeIndex)
    textElement.innerText = textNode.text

    while (optionButtonsElement.firstChild) {
        optionButtonsElement.removeChild(optionButtonsElement.firstChild)
    }

// for loop --> option to add text and  appendChild add button more as requirement 
    textNode.options.forEach(option => {
        if (showOption(option)) {
            const button = document.createElement('button')
            button.innerText = option.text
            button.classList.add('btn')
            button.addEventListener('click', () => selectOption(option))


            optionButtonsElement.appendChild(button)
        }
    })
}
// show required state 

function showOption(option) {
    return option.requiredState == null || option.requiredState(state)
}
// show next text node 
function selectOption(option) {

    const nextTextNodeId = option.nextText
    if (nextTextNodeId <= 0) {
        return startGame()
    }
    state = Object.assign(state, option.setState)
    showTextNode(nextTextNodeId)
}

// Array declaration 
const textNodes = [{
        id: 1,
        text: 'You  awaken to find yourself in cold flagstone.As you stand up you noticed that the small room is  lit by two torches .To the north , there is a door,  to the south a hole in the wall . What would you like to do  ?',
        options: [{
                text: 'Take a torch',
                setState: {
                    torch:true
                    
                 },
                 nextText: 2
                
        },
            {
                text: 'Open the Door',
                nextText: 5
            },

            {
                text: 'Go through the hole',
                nextText: 7
            },
            {
                text: 'Take a nap',
                nextText: 15
            }
        
        ]
    },
    
    {
        id: 2,
        text: 'You lift the torch out of the wall sconce and open the door. Before you stretches a dark corridor that fades into inky, tenebrous, blackness.You walk  for what  feels like an eternity before. You realize that your torch is beginning to burn out.What would  you like to do ?',
        options: [{
                text: 'Keep walking ',
                requiredState: (currentState) => currentState.torch,
                setState: {
                    torch:false,
                    walk: true
                },
                nextText: 3
            },
            {
                text: 'Search for secret doors',
                
                nextText: 6

            },
            {
                text: 'Run Back to get other tourch',
                nextText: 8
            }
        ]
    },

    {
        id: 3,
        text: ' You press forword , praying to 31 gods of Daiz that your torch would not  go out. Fortunately, it does not. Ahead of your darkness gives way to light as a dull indigo glow illuminates the corridor up ahead.You hear the sound of a large rock grinding against stone. What would you like to do ?',
        options: [{
                text: 'Keep Walking',
                requiredState: (currentState) => currentState.walk,
                setState: {
                    walk: false,
                    walkagain: true
                },
                nextText: 4
                
            },
            {
                text: 'Draw Sword',
                nextText: 10
            },
            {
                text: 'Cast a Spell',
                nextText: 11
            }
        ]
    },
    {
        id: 4,
        text: 'As we walk  towards the indigo glow, the corridor gives way to a larger cavern and source of the light becomes apparent, the room is lit by a massive luminescent lake . Lapping at lake is unicorn. What would you like to  do ?',
        options: [{
                text: 'Look at Unicorn',
                nextText: 12
            },
            {
                text: 'Kill Unicorn',
                requiredState: (currentState) => currentState.walkagain,
                setState: {
                    walkagain: false,
                    Kill: true
                },
                nextText: 14
                
                
            },
            {
                text: 'Pet Unicorn',
                nextText: 13
            }
        ]
    },
    {
        id: 5,
        text: ' you cautiously open the door and start to walk forward when your foot catches a loose flagstone. You fall and break  your neck . You are dead',
        options: [{
            text: 'Restart',
            nextText: -1
        }]
    },
    {
        id: 6,
        text: 'There are no secret doors.What would you like to do?',
        options: [{
            text: 'Keep Walking',
            nextText: 3
        },
        
        {
            text: 'Run Back to get other torch ',
            nextText: 8
        }
    ]
},
    {
        id: 7,
        text: 'you are not big enough to go through the hole . What would you like to do ?',
        
        options: [{
            text: 'Take a nap',
            nextText: 15

        },
        { text: 'Open the door',
            nextText:5

        },
       
        ]
    },
    {
        id: 8,
        text: ' You start desperately run back to the main room when your foot catches a loose flagstone.You fall and break your neck. You are dead.',
        options: [{
            text: 'Restart',
            nextText: -1
        }]
    },
    {
        id: 9,
        text: 'you are not big enough to go through the hole . What would you like to do ?',
        
        options: [{
            text: 'Open the door',
            nextText: 5

        },
        { text: 'Go through the hole',
            nextText:7

        }
        ]
    },
    {
        id: 10,
        text: '  You think that an evil is coming down the corridor. As you wait , a loose flagstone falls from ceiling . It hit on your head and break your neck. You are dead',
        options: [
            {
                text: 'Restart',
                nextText: -1
            }
        ]
    },
    {
        id: 11,
        text: ' You  do not know magic . What  would you like to do ?',
        options: [
            {
                text: 'Draw Sword',
                nextText: 10
            },
            {
                text: 'Keep Walking',
                nextText: 4
            }
            

        ]
    },

    {
        id: 12,
        text: ' It looks like unicorn . What  would you like to do ?',
        options: [
            {
                text: 'Kill Unicorn',
                nextText: 14
            },
            {
                text: 'Pet Unicorn',
                nextText: 13
            }
            

        ]
    },
    {
        id: 13,
        text: ' You run , your hand has gone through unicorn mane.The unicorn softly whinnies and nuzzles  in return . His hom pokes you in the eye and recoil in pain . As you do so , your foot catches a  loose flagstone. You fall and break your neck. you are dead.',
        options: [
            {
                text: 'Restart.',
                nextText: -1 
            }
            

        ]
    },
    
    
    {
        id: 14,
        text: 'You kill unicorn and You win',
        options: [{
            text: 'Congratulations. Play Again.',
            nextText: -1
        }]
    },
    
    {
        id: 15,
        text: 'You  awaken to find yourself in cold flagstone.As you stand up you noticed that the small room  is lit by two torches .To the north , there is a door,  to the south a hole in the wall . What would you like to do  ?',
        options: [{
                text: 'Take a torch',
                setState: {
                    torch:true
                    
                 },
                
                 nextText: 2
                
        },
            {
                text: 'Open the Door',
                nextText: 5
            },

            {
                text: 'Go through the hole',
                nextText: 7
            }]
        }
    ]

// call function Start Game
startGame()
