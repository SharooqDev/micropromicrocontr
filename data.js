const mpmcData = {
    "module1": {
        "syllabus": "8085 microprocessor (-Basic Architecture only). 8086 microprocessor – Architecture and signals, Physical Memory organization, Minimum and maximum mode of 8086 system and timings. Comparison of 8086 and 8088.Machine language Instruction format.",
        "topics": [
            {
                "name": "Topic 1: 8085 Architecture & 8086 Fundamentals",
                "questions": [
                    { "q_id": "1", "text": "List features of 8085 microprocessor.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "2", "text": "List any three features of 8085.", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "3", "text": "Differentiate between Microprocessors and Microcontrollers.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "4", "text": "Differentiate between Microprocessor and Microcontroller.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "5", "text": "Differentiate Microprocessor with microcontroller. List the factors that affect selection of a microcontroller.", "marks": 9, "years": ["December 2023"] },
                    { "q_id": "6", "text": "Draw and explain the internal architecture of 8086.", "marks": 10, "years": ["December 2021"] },
                    { "q_id": "7", "text": "Draw and discuss the internal block diagram of 8086.", "marks": 14, "years": ["December 2022"] },
                    { "q_id": "8", "text": "What is pipelined architecture? How is it implemented in 8086?", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "9", "text": "Draw the architecture block diagram of 8085.", "marks": 5, "years": ["December 2023"] },
                    { "q_id": "10", "text": "Draw the architecture of 8085.", "marks": 5, "years": ["November 2024"] },
                    { "q_id": "11", "text": "What are the differences between 8085 and 8086 microprocessors?", "marks": 3, "years": ["November 2024"] },
                    { "q_id": "12", "text": "List the architectural difference between 8085 and 8086.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "13", "text": "Specify the significance of 6-byte pre-fetch Queue in the architecture of 8086.", "marks": 3, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 2: 8086 Register Structure & Physical Address Calculations",
                "questions": [
                    { "q_id": "14", "text": "The value of Code Segment (CS) Register is 3054H and the value of different registers is as follows: BX: 4025H, IP: 1580H, DI: 5467H. Calculate the physical address of the next instruction to be fetched.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "15", "text": "Draw the register organization of 8086 and explain the application of each.", "marks": 10, "years": ["June 2024"] },
                    { "q_id": "16", "text": "Explain the register organization of 8086 with figures.", "marks": 8, "years": ["November 2025"] },
                    { "q_id": "17", "text": "Explain how 20-bit physical address is generated in 8086 microprocessors with suitable examples.", "marks": 4, "years": ["June 2024"] },
                    { "q_id": "18", "text": "A data having segment address is 4235H and offset address is 2198H. Calculate the actual physical address of data. Show the steps involved in the physical address calculation.", "marks": 6, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 3: Pins, Signals & System Modes",
                "questions": [
                    { "q_id": "19", "text": "Give the architectural and signal differences between 8086 and 8088.", "marks": 4, "years": ["December 2021"] },
                    { "q_id": "20", "text": "Compare the architectural and signal difference between 8086 and 8088.", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "21", "text": "Compare the microprocessors 8086 and 8088.", "marks": 5, "years": ["December 2023"] },
                    { "q_id": "22", "text": "Write any three differences between 8086 and 8088 architectures.", "marks": 3, "years": ["November 2025"] },
                    { "q_id": "23", "text": "Describe the functions of following signals in 8086 microprocessor: (i) ALE (ii) BHE", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "24", "text": "Describe function of the following signals of 8086: a) READY b) HOLD c) ALE", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "25", "text": "Describe the functions of following signals in 8086 microprocessors: i) ALE ii) BHE iii) NMI", "marks": 3, "years": ["November 2024"] },
                    { "q_id": "26", "text": "Describe maximum mode configuration of 8086.", "marks": 9, "years": ["December 2023"] },
                    { "q_id": "27", "text": "Describe minimum mode configuration of 8086 and what is the significance of bus controller in the maximum mode configuration?", "marks": 9, "years": ["November 2024"] },
                    { "q_id": "28", "text": "List any eight signals of 8086 with their functions.", "marks": 8, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 4: Physical Memory Organization & Bus Timings",
                "questions": [
                    { "q_id": "29", "text": "Draw the Memory Read and Write timing diagrams of 8086 in Minimum mode.", "marks": 9, "years": ["December 2021"] },
                    { "q_id": "30", "text": "With a neat sketch explain the read and write cycle timing diagram of 8086 in minimum mode.", "marks": 14, "years": ["December 2022"] },
                    { "q_id": "31", "text": "Draw and discuss the read and write timing diagram of 8086 in minimum mode.", "marks": 8, "years": ["June 2024"] },
                    { "q_id": "32", "text": "Explain the physical and logical memory organization of 8086 with neat diagrams.", "marks": 9, "years": ["December 2023"] },
                    { "q_id": "33", "text": "Explain the physical memory organization of 8086 with suitable diagram.", "marks": 6, "years": ["June 2024"] },
                    { "q_id": "34", "text": "Explain the physical and logical memory organization of 8086 with neat diagrams.", "marks": 9, "years": ["November 2024"] },
                    { "q_id": "35", "text": "Explain the physical memory organization of 8086 with figures.", "marks": 6, "years": ["November 2025"] }
                ]
            }
        ]
    },
    "module2": {
        "syllabus": "Addressing Modes of 8086. Instruction set – data copy /transfer instructions, arithmetic instructions, logical instructions, string manipulation instructions, branch instructions, unconditional and conditional branch instruction, flag manipulation and processor control instructions. Assembler Directives and operators. Assembly Language Programming with 8086.",
        "topics": [
            {
                "name": "Topic 1: Addressing Modes & Flag Registers",
                "questions": [
                    { "q_id": "36", "text": "Discuss addressing modes supported by 8086 with suitable examples.", "marks": 9, "years": ["December 2021"] },
                    { "q_id": "37", "text": "Write any three addressing mode of 8086 with example and write the effective address calculation in each.", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "38", "text": "Explain the various addressing modes supported by 8086 instructions.", "marks": 10, "years": ["December 2023"] },
                    { "q_id": "39", "text": "State what is addressing modes and explain various addressing modes supported by 8086, with suitable examples.", "marks": 10, "years": ["June 2024"] },
                    { "q_id": "40", "text": "Discuss addressing modes supported by 8086 with suitable examples.", "marks": 10, "years": ["November 2024"] },
                    { "q_id": "41", "text": "Draw the structure of 8086 flag register and mention the purpose of each flag.", "marks": 5, "years": ["December 2021"] },
                    { "q_id": "42", "text": "Draw the structure of 8086 flag register and mention the purpose of each flag.", "marks": 5, "years": ["November 2024"] },
                    { "q_id": "43", "text": "Find the physical address of the memory locations referred by the following instructions, when DS = 2AD3H, CS=0058H, BX=0312H, SI=0058H.\ni) MOV AL, [BX] ii) MOV [BX][SI]15H, DL", "marks": 4, "years": ["December 2023"] },
                    { "q_id": "44", "text": "Find the physical address of the memory locations referred by the following instructions, when DS = 9D8FH, CS = 500CH, BX = 03B2H, SI = 1004H.\ni) MOV [BX], AL ii) MOV AL, [BX][SI]A3H", "marks": 4, "years": ["November 2024"] },
                    { "q_id": "45", "text": "List any three flag manipulation instructions of 8086 and their functions.", "marks": 3, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 2: Instruction Tracking & Evaluation",
                "questions": [
                    { "q_id": "46", "text": "Assume that 8086 registers having values AX=0030H, BX = 0031H, CX=0032H, DX=0033H, Flag – 0000H. Predict the values of Registers and Flags [ AX, BX, CX, DX, Carry flag (CF), Zero Flag (ZF), Sign Flag (SF) ] after the execution of following instructions: (Assume each instruction are being executed independently)\ni) ROR AX,04h ii) CMP BX, CX iii) XCHG CX, DX iv) AND AX, BX v) LOOP Addr vi) XOR AX, AX vii) STC\nHint – Draw a table with columns Instructions, AX, BX, CX, DX, CF, ZF, SF and fill the answers.", "marks": 7, "years": ["December 2021"] },
                    { "q_id": "47", "text": "Discuss about the data transfer instructions with examples.", "marks": 5, "years": ["December 2021"] },
                    { "q_id": "48", "text": "List the 8086 instructions used for transferring data between registers, memory, stack, and I/O devices.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "49", "text": "List the 8086 instructions used for transferring data between registers, memory, stack, and I/O devices.", "marks": 3, "years": ["November 2024"] },
                    { "q_id": "50", "text": "Explain the data transfer instructions of 8086 with examples.", "marks": 8, "years": ["November 2025"] },
                    { "q_id": "51", "text": "Explain the functions of the following 8086 instructions: (i) LOOP (ii) XCHG (iii) STC", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "52", "text": "Differentiate jump and loop instructions in 8086 with suitable examples.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "53", "text": "List any three String instructions supported by 8086.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "54", "text": "Explain rotate and shift instructions with suitable examples.", "marks": 8, "years": ["June 2024"] },
                    { "q_id": "55", "text": "Explain the shift and rotate instructions of 8086 with examples.", "marks": 8, "years": ["November 2025"] },
                    { "q_id": "56", "text": "Explain Branching instructions with suitable examples.", "marks": 7, "years": ["November 2024"] }
                ]
            },
            {
                "name": "Topic 3: Assembler Directives",
                "questions": [
                    { "q_id": "57", "text": "State the significance of assembler directives in assembly language program and provide two examples for it.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "58", "text": "Specify the use of the assembler directives: (i) EQU (ii) ENDP", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "59", "text": "Specify the use of the assembler directives: i) ENDP ii) ASSUME", "marks": 3, "years": ["November 2024"] },
                    { "q_id": "60", "text": "Write about the uses of following assembler directives: 1) SEGMENT 2) ASSUME 3) EQU", "marks": 3, "years": ["November 2025"] },
                    { "q_id": "61", "text": "State the purpose of assembler directives and explain SEGMENT, OFFSET, PROC directives.", "marks": 4, "years": ["June 2024"] },
                    { "q_id": "62", "text": "Distinguish between macro and subroutine with suitable example.", "marks": 9, "years": ["December 2023"] }
                ]
            },
            {
                "name": "Topic 4: 8086 Assembly Language Programming (ALPs)",
                "questions": [
                    { "q_id": "63", "text": "Write an 8086-program to find the largest among 'n' numbers (each numbers and count are of one byte only). Kindly assume that the size of array(count) stored in 2000h, and the numbers(array) stored from 2001h onwards up to 'n' continues locations.", "marks": 7, "years": ["December 2021"] },
                    { "q_id": "64", "text": "Write an assembly language program to find the largest and smallest number from an unordered array of 16-bit numbers. Assume the array contains 15 numbers and the starting location as 2500H. Draw the flowchart for the program.", "marks": 14, "years": ["December 2022"] },
                    { "q_id": "65", "text": "Write an assembly language program to find the total number of even and odd numbers from an array of 16-bit numbers. Assume the array contains 20 numbers and the starting location as 5500H. Draw the flowchart for the program.", "marks": 14, "years": ["December 2022"] },
                    { "q_id": "66", "text": "Write an 8086 program for finding factorial of a given number. Assume that the number is at 4000h, and the result need to be stored at location 5000h.", "marks": 5, "years": ["December 2023"] },
                    { "q_id": "67", "text": "Write an 8086-assembly language program to find even numbers from an array of n, 8-bit numbers and store the even numbers in a separate array. Assume Location (Loc) 2000h holds the value of 'n', The Array elements are stored from Loc. 2001 up to 'n' continues locations. Even numbers need to be stored Loc 2500h onwards.", "marks": 6, "years": ["June 2024"] },
                    { "q_id": "68", "text": "Write an 8086 assembly language program for finding the reverse of a given input string.", "marks": 7, "years": ["November 2024"] },
                    { "q_id": "69", "text": "Write an assembly language program for 8086 to find whether the given 8-bit number is positive or negative.", "marks": 6, "years": ["November 2025"] },
                    { "q_id": "70", "text": "Write an assembly language program for 8086 to find the square root of an 8-bit number. (Assume the given 8-bit number is a perfect square).", "marks": 6, "years": ["November 2025"] }
                ]
            }
        ]
    },
    "module3": {
        "syllabus": "Stack structure of 8086, programming using stack- Interrupts - Types of Interrupts and Interrupt Service Routine- Handling Interrupts in 8086- Interrupt programming. -Programmable Interrupt Controller - 8259, Architecture (Just mention the control word, no need to memorize the control word)- Interfacing Memory with 8086.",
        "topics": [
            {
                "name": "Topic 1: Stack Layout & Stack Operations",
                "questions": [
                    { "q_id": "71", "text": "Explain the stack structure of 8086.", "marks": 4, "years": ["December 2021"] },
                    { "q_id": "72", "text": "Describe the stack structure and operations of 8086.", "marks": 4, "years": ["December 2023"] },
                    { "q_id": "73", "text": "Explain the stack operations and structure of 8086 with suitable examples.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "74", "text": "Explain the stack structure of 8086.", "marks": 7, "years": ["November 2025"] },
                    { "q_id": "75", "text": "Write the functions performed by PUSH and POP instructions in 8086 with appropriate diagram.", "marks": 3, "years": ["December 2022"] }
                ]
            },
            {
                "name": "Topic 2: 8086 Interrupt Processing Mechanics",
                "questions": [
                    { "q_id": "76", "text": "Explain how the INT n instruction finds the starting address of its interrupt service routine in IVT.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "77", "text": "Explain how the INT n instruction finds the starting address of its interrupt service routine in IVT.", "marks": 3, "years": ["November 2024"] },
                    { "q_id": "78", "text": "Classify various categories of interrupts available in 8086.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "79", "text": "Write notes on the following based on 8086: a. software interrupt b. hardware interrupt c. nested interrupt", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "80", "text": "Define the term interrupt. Explain the different types of interrupts in 8086.", "marks": 7, "years": ["November 2025"] },
                    { "q_id": "81", "text": "What is an interrupt vector table? Explain its structure in 8086.", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "82", "text": "What is an interrupt vector table? Explain its structure in 8086.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "83", "text": "Explain the interrupt cycle of 8086.", "marks": 8, "years": ["December 2022"] },
                    { "q_id": "84", "text": "Explain the interrupt process of 8086.", "marks": 8, "years": ["November 2024"] },
                    { "q_id": "85", "text": "Explain the interrupt processing cycle of 8086 with flowchart.", "marks": 7, "years": ["November 2025"] },
                    { "q_id": "86", "text": "Differentiate maskable and non-maskable interrupts in 8086.", "marks": 6, "years": ["December 2022"] },
                    { "q_id": "87", "text": "Distinguish between maskable and non-maskable interrupts.", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "88", "text": "Differentiate maskable and non-maskable interrupts in 8086.", "marks": 4, "years": ["November 2024"] },
                    { "q_id": "89", "text": "What is an Interrupt Service Routine?", "marks": 4, "years": ["December 2023"] },
                    { "q_id": "90", "text": "Describe the interrupt handling process in 8086 microprocessors.", "marks": 10, "years": ["December 2023"] },
                    { "q_id": "91", "text": "Explain the interrupt response sequence of 8086.", "marks": 6, "years": ["June 2024"] },
                    { "q_id": "92", "text": "Find the interrupt vector addressing of following interrupts in IVT of 8086: a) NMI b) INT 20H c) Divided by Zero", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "93", "text": "An assembly language program has an instruction INT 20H. Find the segment address and offset address of its ISR.", "marks": 3, "years": ["November 2025"] },
                    { "q_id": "94", "text": "Differentiate between hardware and software interrupts.", "marks": 4, "years": ["June 2024"] }
                ]
            },
            {
                "name": "Topic 3: 8259 Programmable Interrupt Controller",
                "questions": [
                    { "q_id": "95", "text": "Draw and explain the internal architecture of 8259.", "marks": 8, "years": ["December 2021"] },
                    { "q_id": "96", "text": "Draw the architectural block diagram of 8259A and explain the function of each block.", "marks": 14, "years": ["December 2022"] },
                    { "q_id": "97", "text": "Draw the internal architecture of 8259 and explain.", "marks": 8, "years": ["June 2024"] },
                    { "q_id": "98", "text": "Draw and explain the internal architecture of 8259.", "marks": 6, "years": ["November 2024"] },
                    { "q_id": "99", "text": "Explain the architecture of 8259.", "marks": 7, "years": ["November 2025"] },
                    { "q_id": "100", "text": "State the purpose of Interrupt Vector Table of 8086 and explain its structure.", "marks": 6, "years": ["December 2021"] },
                    { "q_id": "101", "text": "List the features of 8259 (Programmable Interrupt Controller).", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "102", "text": "Explain any three modes of operations of 8259.", "marks": 3, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 4: Memory Interfacing with 8086",
                "questions": [
                    { "q_id": "103", "text": "Interface two 32K X 8 EPROMS and two 32K X 8 RAM chips with 8086 microprocessor and draw the suitable circuit showing their interfacing.", "marks": 10, "years": ["December 2021"] },
                    { "q_id": "104", "text": "Interface two 32K X 8 EPROMS and two 32K X 8 RAM chips with 8086, microprocessor and draw the suitable circuit showing their interfacing.", "marks": 10, "years": ["November 2024"] },
                    { "q_id": "105", "text": "Interface 16Kx8 RAM using four numbers of 8Kx8 memory chips and 16Kx8 ROM using two numbers of 8Kx8 EPROM chips. The address map is given as RAM starts at 00000H and ROM ends at FFFFFH.", "marks": 10, "years": ["December 2023"] },
                    { "q_id": "106", "text": "Design an interface between 8086 and two 4K x 8 EPROMs and two 4K x 8 RAM chips. Select suitable address maps.", "marks": 10, "years": ["June 2024"] }
                ]
            }
        ]
    },
    "module4": {
        "syllabus": "Programmable Peripheral Input/output port 8255 - Architecture and modes of operation- Programmable interval timer 8254-Architecture and modes of operation- DMA controller 8257 Architecture (Just mention the control word, no need to memorize the control word of 8254 and 8257)",
        "topics": [
            {
                "name": "Topic 1: 8255 Programmable Peripheral Interface",
                "questions": [
                    { "q_id": "107", "text": "Interpret the mode and configurations of 8255 after its control word register is loaded with 86H.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "108", "text": "Interpret the mode and configurations of 8255 after its control word register is loaded with 83H.", "marks": 3, "years": ["November 2024"] },
                    { "q_id": "109", "text": "Explain different modes of operation of 8255 PPI.", "marks": 5, "years": ["December 2021"] },
                    { "q_id": "110", "text": "Explain the different modes of operation of 8255 in detail.", "marks": 14, "years": ["December 2022"] },
                    { "q_id": "111", "text": "Explain the different modes of operation of 8255 in detail.", "marks": 10, "years": ["November 2024"] },
                    { "q_id": "112", "text": "Explain the modes of operations of 8255.", "marks": 6, "years": ["November 2025"] },
                    { "q_id": "113", "text": "With a neat diagram describe the architecture of 8255 PPI.", "marks": 8, "years": ["December 2021"] },
                    { "q_id": "114", "text": "Explain the architecture of 8255 PPI with a neat diagram.", "marks": 10, "years": ["December 2023"] },
                    { "q_id": "115", "text": "Explain the 8255 PPI with a neat diagram.", "marks": 8, "years": ["June 2024"] },
                    { "q_id": "116", "text": "With a neat diagram describe the architecture of 8255 PPI.", "marks": 5, "years": ["November 2024"] },
                    { "q_id": "117", "text": "Explain the architecture of 8255.", "marks": 8, "years": ["November 2025"] },
                    { "q_id": "118", "text": "Write the function of the following control signals in 8255: RD, WR, A0, A1, RESET, CS.", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "119", "text": "If the control register is loaded with 10111XXX, what is the configuration for the 8255 PPI?", "marks": 4, "years": ["December 2023"] },
                    { "q_id": "120", "text": "Suppose 8 LEDs connected to 8255 Port-C Pins (PC0 – PC7), what will be the sequence of control words to be pushed to the 8255 for turning-on the LEDs connected at Odd Pins (PC0, PC2, PC4, PC6). Hint: Assume a High in Port C Pin will turn-on the LED.", "marks": 8, "years": ["June 2024"] },
                    { "q_id": "121", "text": "Explain about the handshaking signals of 8255.", "marks": 3, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 2: 8254 Programmable Interval Timer",
                "questions": [
                    { "q_id": "122", "text": "Explain the 8254 programmable timer and its operation modes with a neat block diagram.", "marks": 9, "years": ["December 2021"] },
                    { "q_id": "123", "text": "Explain the operation modes of 8254 programmable timer with a neat diagram.", "marks": 9, "years": ["November 2024"] },
                    { "q_id": "124", "text": "Draw and explain the operational waveform of 8254 in MODE 0 operation.", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "125", "text": "List the features of 8254 Programmable Interval Timer.", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "126", "text": "Explain how 8254 is used as a square wave generator.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "127", "text": "Draw and discuss the internal architecture of 8254.", "marks": 6, "years": ["June 2024"] },
                    { "q_id": "128", "text": "Draw the architecture of 8254.", "marks": 3, "years": ["November 2025"] },
                    { "q_id": "129", "text": "Explain the modes of operations of 8254.", "marks": 6, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 3: 8257 DMA Controller Architecture",
                "questions": [
                    { "q_id": "130", "text": "Explain the features of 8257 DMA controller.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "131", "text": "Give the registers available in 8257 DMA Controller. Explain their functions.", "marks": 6, "years": ["December 2021"] },
                    { "q_id": "132", "text": "Draw and explain the internal architecture of 8257.", "marks": 14, "years": ["December 2022"] },
                    { "q_id": "133", "text": "Draw the internal architecture of 8257.", "marks": 14, "years": ["November 2024"] },
                    { "q_id": "134", "text": "Give the purposes of the signals DRQ, TC, MARK of 8257 (DMA Controller).", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "135", "text": "Illustrate the role and operations of a DMA controller (8257) with neat diagrams.", "marks": 8, "years": ["December 2023"] },
                    { "q_id": "136", "text": "Describe the data transfer modes of operations of 8257 DMA controller.", "marks": 6, "years": ["December 2023"] },
                    { "q_id": "137", "text": "Justify the statement: 'DMA controlled data transfer faster than CPU controlled data transfer'.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "138", "text": "With a neat diagram describe the architecture of 8257.", "marks": 6, "years": ["June 2024"] },
                    { "q_id": "139", "text": "Explain the architecture of 8257.", "marks": 8, "years": ["November 2025"] }
                ]
            }
        ]
    },
    "module5": {
        "syllabus": "8051 Architecture- Register Organization- Memory and I/O addressing- Interrupts and Stack- 8051 Addressing Modes- Instruction Set- data transfer instructions, arithmetic instructions, logical instructions, Boolean instructions, control transfer instructions- Simple programs.",
        "topics": [
            {
                "name": "Topic 1: 8051 Architecture & Memory Interfacing",
                "questions": [
                    { "q_id": "144", "text": "Explain the Internal RAM organization of 8051 with neat diagram.", "marks": 8, "years": ["December 2021"] },
                    { "q_id": "145", "text": "Explain the Internal RAM organization of 8051 with neat diagram.", "marks": 5, "years": ["November 2024"] },
                    { "q_id": "146", "text": "Explain the internal memory organization of 8051.", "marks": 8, "years": ["November 2025"] },
                    { "q_id": "147", "text": "Explain internal architecture of 8051 with neat diagram.", "marks": 9, "years": ["December 2021"] },
                    { "q_id": "148", "text": "Explain the architecture of 8051 with neat diagram.", "marks": 9, "years": ["June 2024"] },
                    { "q_id": "149", "text": "Explain internal architecture of 8051 with neat diagram.", "marks": 9, "years": ["November 2024"] },
                    { "q_id": "150", "text": "State the name and purpose of any 6 special function registers (SFRs) of 8051 microcontroller.", "marks": 5, "years": ["December 2021"] },
                    { "q_id": "151", "text": "Describe internal memory organization of 8051 microcontroller.", "marks": 3, "years": ["December 2023"] },
                    { "q_id": "152", "text": "Explain how external memories can be interfaced to 8051 microcontrollers.", "marks": 5, "years": ["December 2023"] },
                    { "q_id": "153", "text": "Explain the register banks 8051 with neat diagram.", "marks": 5, "years": ["June 2024"] }
                ]
            },
            {
                "name": "Topic 2: 8051 Ports, Interrupts & Stack",
                "questions": [
                    { "q_id": "154", "text": "Explain IO ports available in 8051.", "marks": 3, "years": ["December 2021"] },
                    { "q_id": "155", "text": "Explain the IO ports available in 8051.", "marks": 3, "years": ["June 2024"] },
                    { "q_id": "156", "text": "Explain IO ports available in 8051.", "marks": 3, "years": ["November 2024"] },
                    { "q_id": "157", "text": "Explain the interrupt and stack structure of 8051.", "marks": 10, "years": ["December 2022"] },
                    { "q_id": "158", "text": "Explain about TCON and TMOD registers of 8051.", "marks": 8, "years": ["November 2025"] }
                ]
            },
            {
                "name": "Topic 3: 8051 Addressing Modes, Instructions & Status Flags",
                "questions": [
                    { "q_id": "159", "text": "List any four addressing modes supported by 8051 microcontrollers with one example each.", "marks": 6, "years": ["December 2021"] },
                    { "q_id": "160", "text": "Explain the addressing modes of 8051 with example.", "marks": 10, "years": ["December 2022"] },
                    { "q_id": "161", "text": "Explain addressing modes of 8051 microcontroller.", "marks": 9, "years": ["June 2024"] },
                    { "q_id": "162", "text": "Explain the addressing modes of 8051 with example.", "marks": 9, "years": ["November 2024"] },
                    { "q_id": "163", "text": "List any three addressing modes of 8051 with examples.", "marks": 3, "years": ["November 2025"] },
                    { "q_id": "164", "text": "Draw and explain the format of program status word in 8051.", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "155", "text": "Draw the structure of Program Status Word (PSW) of 8051.", "marks": 5, "years": ["June 2024"] },
                    { "q_id": "166", "text": "Differentiate MOV, MOVC, MOVX instructions of 8051 microcontroller.", "marks": 3, "years": ["December 2023"] }
                ]
            },
            {
                "name": "Topic 4: 8051 Microcontroller Programs",
                "questions": [
                    { "q_id": "167", "text": "Write an assembly language program for 8051 to compute x to the power n where both x and n are 8-bit numbers given by user and the result should not be more than 16 bits.", "marks": 3, "years": ["December 2022"] },
                    { "q_id": "168", "text": "Write an assembly language program for 8051 to perform addition of two 2x2 matrices.", "marks": 4, "years": ["December 2022"] },
                    { "q_id": "169", "text": "Write an assembly language program for 8051 to find the transpose of a 2x2 matrix.", "marks": 4, "years": ["December 2022"] },
                    { "q_id": "170", "text": "Write an assembly language program to transfer ten bytes of data from memory location 4500H to 4700H.", "marks": 5, "years": ["December 2023"] },
                    { "q_id": "171", "text": "Write an assembly language program to transfer ten bytes of data from memory location 3500H to 4700H / 3700H.", "marks": 5, "years": ["November 2024"] },
                    { "q_id": "172", "text": "Write an 8051 program to find the largest number in an array of 8-bit numbers.", "marks": 6, "years": ["November 2025"] },
                    { "q_id": "173", "text": "Write an 8051 program to find the sum of odd number in an array of 8-bit numbers.", "marks": 6, "years": ["November 2025"] }
                ]
            }
        ]
    }
};