// src/data/drive/core/theory4.js: fixed questions for electronics students. The form is explained in theory1.js.
export const THEORY4 = String.raw`
## digital-electronics
# dg-latch-ff 1 probetip#run-dff
What is the difference between a latch and a flip-flop?
= A flip-flop changes only at a clock edge
- A latch can't store a bit | Both store one bit.
- A flip-flop needs no clock, but a latch does | It is the other way round: the edge of the clock decides.
- A latch is made of resistors only | Both are built from gates.
e: A latch follows its input as long as the enable signal is high. A flip-flop looks at its input only at the edge.
s: Latch: level. Flip-flop: edge.
n: Why do most designs use flip-flops? | All bits change at the same moment, so the timing can be checked.
# dg-race 2 probetip#run-masterslave
A level-triggered JK flip-flop has J = K = 1, and the clock stays high for a long time. What happens?
= The output toggles again and again
- The output stays 0 | J = K = 1 means toggle, not reset.
- The output toggles once | That is what an edge-triggered one does.
- The output is not defined, as with S = R = 1 | JK was made to give this case a meaning.
e: This is the race-around condition. After each toggle the new output reaches the inputs, and the clock is still high.
s: Toggle + long level = race.
n: Name two remedies. | A master-slave flip-flop, or triggering at the edge.
# dg-universal 1 probetip#run-universal
Which gate can build every other gate alone?
= NAND
- AND | Without an inverter you never get NOT.
- XOR | XOR and constants give NOT, but never AND.
- OR | Without an inverter you never get NOT.
e: NAND with both inputs joined is NOT. NAND and NOT give AND, and with De Morgan's law OR.
s: NAND and NOR are universal.
n: How many NAND gates make an XOR? | Four.
# dg-hazard 2
A circuit without memory gives a short wrong pulse when one input changes. What is this called?
= Hazard
- Race-around | That belongs to a JK flip-flop with a long clock pulse.
- Metastability | That happens in a flip-flop whose input changes at the clock edge.
- Fan-out | That is the number of inputs that an output can drive.
e: The signal takes two ways of different length. For a moment both ways disagree.
s: Two ways, two delays, one glitch.
n: How do you remove a static hazard in a K-map? | Add a group that covers the border between two neighbouring groups.
# dg-mux-func 2 probetip#run-mux8
How many select lines does a multiplexer with 8 data inputs have?
= 3
- 8 | Those are the data inputs. The select lines choose one by its number.
- 4 | With 4 lines you could choose from 16 inputs.
- 1 | One line can choose only from two inputs.
e: 2 to the power 3 is 8.
s: Inputs = 2 to the power of the select lines.
n: Can it also build a logic function? | Yes, any function of 3 variables: put the truth table on the data inputs.
# dg-sync-async 1 probetip#run-ripple
What is the weak point of a ripple counter?
= The delays of the flip-flops add up
- It needs more gates than a synchronous one | It needs fewer. That is its strong point.
- It can count only down | It can do both.
- It has no clock | The first flip-flop has one. Each output drives the next.
e: The last bit changes after all others. For a moment, wrong numbers appear, and the highest frequency falls with each stage.
s: Ripple: one after the other. Synchronous: all together.
n: Where is it still used? | As a simple frequency divider, where only the last output matters.
# dg-setup-hold 2 regwire
What is the setup time of a flip-flop?
= The time the input must be stable before the clock edge
- The time the input must stay stable after the clock edge | That is the hold time.
- The time from the edge to the new output | That is the propagation delay from clock to output.
- The length of the clock pulse | That is the pulse width.
e: If the input changes in this time, the flip-flop may hang between 0 and 1 for a while (metastability).
s: Setup before, hold after.
n: Which one can you repair with a slower clock? | Only a setup violation. A hold violation doesn't depend on the clock period.
# dg-tristate 1
Why do devices on a common bus need tri-state outputs?
= So that all but one can let go of the line
- So that each line can carry three bits at once | The third state is no value. It means "not connected".
- So that the bus is faster | The reason is not speed.
- So that the line can be −5 V too | The third state has no voltage of its own.
e: If one output drives 1 and another 0, a large current flows, and the value is wrong.
s: One speaks, the others let go.
n: What is the third state called? | High impedance, written as Z.
# dg-mealy-moore 2 tapehead
In a Moore machine, on what does the output depend?
= On the state only
- On the state and the input | That is a Mealy machine.
- On the input only | Then it would have no memory and no states.
- On the clock frequency | The clock only decides when the state changes.
e: A Mealy machine can react within the same clock cycle and often needs fewer states. A Moore machine is quieter.
s: Moore: state. Mealy: state and input.
n: Which one can give glitches at its output? | Mealy, because a change of the input reaches the output directly.
# dg-ram-types 1
Which memory must be refreshed again and again?
= DRAM
- SRAM | It keeps its bit in a loop of transistors as long as it has power.
- Flash | It keeps data even without power.
- ROM | Its content is fixed.
e: DRAM stores a bit as charge in a tiny capacitor that leaks. It is dense and cheap, so it is used as main memory.
s: D for dynamic: the charge runs away.
n: Where is SRAM used? | In caches, because it is fast and needs no refresh.
# dg-cmos-power 2 probetip#run-cmos
When does a CMOS gate use most of its power?
= While it switches
- While its output is 1 | In a steady state one of the two transistors is off, so almost no current flows.
- While its output is 0 | In a steady state one of the two transistors is off.
- It always uses the same | The power rises with the frequency.
e: Each change charges or discharges the capacitance at the output: P = C × V² × f.
s: No change, almost no power.
n: What saves more: half the frequency or half the voltage? | Half the voltage, because it counts squared.

# dg-decoder-demux 1 probetip#run-decoder
A 3-to-8 decoder gets the input 101. What happens at its outputs?
= Only output 5 becomes active
- Outputs 1 and 3 become active | The three bits are read together as one number.
- All outputs with an odd number become active | Exactly one output is chosen.
- Output 3 becomes active | 101 is 5, not 3.
e: 101 in binary is 5. A decoder activates exactly one of its 8 outputs.
s: Number in, one line out.
n: How do you make a logic function with it? | Join the outputs of its minterms with an OR gate.

## analog-electronics
# an-diode-led 1 probetip#run-leds
Why does an LED at 5 V need a series resistor?
= The current would rise without limit
- The LED would stay dark | It would light up very brightly, for a short time.
- The voltage at the LED would be too low | The LED sets its voltage itself, about 2 to 3 V.
- The LED would change its colour | Damage is the problem, not colour.
e: Beyond its forward voltage, a tiny bit more voltage gives a lot more current. The resistor takes the rest and sets the current.
s: The diode sets the voltage, the resistor sets the current.
n: Which resistor for a red LED (2 V) with 10 mA at 5 V? | (5 − 2) ÷ 0.01 = 300 Ω, so 330 Ω.
# an-bias 1 probetip#run-divbias
Why does a transistor amplifier need a bias?
= So that the transistor stays in the active region
- So that it needs no supply | The bias comes from the supply.
- So that the input signal is made smaller at the base | The bias doesn't change the signal.
- So that the output is always 0 V | The output sits somewhere in the middle, so that it can go up and down.
e: Without bias, a small AC signal would switch the transistor off for a half wave, and the output would be cut.
s: First the working point, then the signal.
n: Why is the voltage-divider bias popular? | Its working point hardly depends on β, which differs from transistor to transistor.
# an-ce-phase 1 probetip#run-ceamp
How does the output of a common-emitter amplifier lie to its input?
= It is inverted
- In phase | That is true for the common collector and the common base.
- 90° later | That would need a capacitor or coil that decides the gain.
- There is no fixed relation | There is: 180° at medium frequencies.
e: More base current means more collector current, a larger drop at RC, and a lower output voltage.
s: Up at the base, down at the collector.
n: Which circuit has a gain of nearly 1 and why is it used? | The common collector (emitter follower). It has a high input and a low output resistance.
# an-emitter-cap 2 probetip#run-ceamp
The bypass capacitor at the emitter resistor is removed. What happens to the voltage gain?
= It falls
- It rises | RE now also works against the AC signal.
- It stays the same | Only the DC working point stays the same.
- It becomes 0 | The amplifier still works, with a gain of about RC ÷ RE.
e: Without the capacitor, RE gives negative feedback for AC. The gain is smaller, but more stable.
s: No bypass: less gain, less distortion.
n: What happens to the input resistance? | It rises, because RE appears multiplied by β.
# an-ideal-opamp 1 probetip#run-inverting
Which pair belongs to an ideal op-amp?
= Infinite input resistance, zero output resistance
- Zero input resistance, infinite output resistance | It is the other way round.
- Infinite input and output resistance | Then the output could not drive a load.
- Zero input and output resistance | Then the input would load the source.
e: It takes no current from the source and gives any current to the load. Its gain and bandwidth are infinite.
s: Takes nothing, gives everything.
n: What are the two golden rules with negative feedback? | No current flows into the inputs, and both inputs have the same voltage.
# an-slew 2 probetip#run-slewrate
A 10 kHz sine of 10 V comes out of an op-amp as a triangle. What is the reason?
= Its slew rate is too low
- Its input resistance is too high | A high input resistance is good.
- Its offset is too large | An offset shifts the output but keeps its shape.
- The supply is too high | Then the sine would not suffer.
e: The output can rise only by a fixed number of volts in each microsecond. A large, fast sine needs more.
s: Needed: 2π × f × amplitude.
n: Would a smaller amplitude help? | Yes. The slope falls with the amplitude and with the frequency.
# an-zener 1 probetip#run-zenerreg
How is a Zener diode used in a voltage regulator?
= In reverse, in its breakdown region
- Forward, like an ordinary diode | Then it holds only about 0.7 V.
- In reverse, below breakdown | There it hardly conducts and holds nothing.
- In series with the load, as a kind of resistor | It lies in parallel to the load. The resistor is in series.
e: In breakdown its voltage hardly changes with the current. The series resistor takes the rest.
s: Backwards and beyond the knee.
n: What happens if the load is removed? | The whole current flows through the Zener. It must be able to bear that power.
# an-ripple 1 probetip#run-filter
A rectifier with a capacitor has too much ripple. What helps?
= A larger capacitor
- A smaller load resistance | More current empties the capacitor faster, so the ripple grows.
- A half-wave in place of a full-wave rectifier | Then the capacitor waits twice as long to be refilled.
- A lower frequency | Then the time between two peaks is longer.
e: Ripple is about I ÷ (f × C). For a full wave, f is twice the frequency of the mains.
s: More C, more f, less current.
n: What is the price of a very large capacitor? | Short, high current peaks through the diodes.
# an-mosfet-gate 1 probetip#run-mosfet
What controls the drain current of a MOSFET?
= The voltage between gate and source
- The current into the gate | At DC no current flows into the gate. That would be a BJT.
- The temperature of the case | It has an influence, but it isn't the control.
- Only the voltage between bulk and drain | The bulk has a small effect.
e: The gate is insulated by an oxide. Its field makes the channel.
s: BJT: current. MOSFET: voltage.
n: Why can static electricity destroy it? | The oxide is very thin, and there is no path for the charge to flow away.
# an-schmitt 2 probetip#run-schmitt
A slow, noisy signal must become clean 0 and 1. Why is a Schmitt trigger better than a simple comparator?
= It has two thresholds
- It is always faster | The speed is not the point.
- It needs no supply | It does need one.
- It filters all high frequencies | It is no filter.
e: With one threshold, noise near it switches the output many times. With hysteresis, the signal must go back a good way before it switches again.
s: Two thresholds: no chatter.
n: Where do you find it in daily life? | At a push button, or in a thermostat.
# an-wien 2 probetip#run-wien
What must be true for a circuit to oscillate at a steady level?
= Loop gain 1 and a phase of 0° or 360°
- Loop gain 0 | Then nothing comes back.
- Loop gain 1 and a phase of 180° | Then the feedback is negative and works against the signal.
- Any gain with positive feedback | Below 1 it dies out, and far above 1 it is cut off.
e: This is the Barkhausen criterion. To start, the loop gain must be a little above 1.
s: What comes back must be equal in size and in step.
n: What starts the oscillation? | Noise. The frequency that fits is amplified again and again.
# an-earth-bjt-sat 1 probetip#run-switch
A BJT works as a closed switch. In which region is it?
= Saturation
- Active | There it amplifies, and too much power is lost in it.
- Cut-off | That is the open switch.
- Breakdown | That destroys it sooner or later.
e: In saturation both junctions are forward biased, and VCE is only about 0.2 V.
s: Open: cut-off. Closed: saturation.
n: How do you make sure that it saturates? | Give more base current than IC ÷ β, often twice to ten times as much.

## signals-and-communication
# sc-nyquist 1 probetip
A signal has frequencies up to 4 kHz. How fast must it be sampled at least?
= At more than 8,000 samples a second
- At 4,000 samples a second | Two samples are needed for each period of the highest frequency.
- At 2,000 samples a second | That is half of the highest frequency. It must be twice.
- At any rate, if the samples are exact | Exact samples don't help if they are too rare.
e: This is the sampling theorem. Below it, high frequencies appear as low ones (aliasing).
s: More than twice the highest frequency.
n: Why does a CD use 44.1 kHz and not 40? | The filter before sampling needs a little room between 20 kHz and half the rate.
# sc-alias-filter 2 probetip
Where does the anti-aliasing filter stand?
= Before the sampler
- After the D/A converter | There stands the reconstruction filter.
- After the sampler, in software | Once aliasing has happened, it can't be told from the real signal.
- In the clock line | The clock isn't filtered for this.
e: It is a low-pass filter that removes everything above half the sampling rate.
s: Filter first, then sample.
n: What does a 5 kHz tone become when sampled at 8 kHz? | It appears as 3 kHz.
# sc-am-fm 1 probetip#run-fmmod
Why does FM suffer less from noise than AM?
= Noise mainly changes the amplitude
- FM uses less bandwidth | It uses more. That is its price.
- FM has more power | Power isn't the reason.
- Noise exists only at low frequencies | Noise exists at all frequencies.
e: In FM the message is in the frequency. The receiver cuts the amplitude flat, and much of the noise is gone.
s: AM: height. FM: spacing.
n: Why is AM still used by aircraft? | Two stations at once can both be heard, so a call is not hidden by a stronger one.
# sc-modulate-why 1 probetip#run-ammod
Why is speech not sent directly as a radio wave without modulation?
= The antenna would have to be many kilometres long
- Speech has no energy | An amplifier can give it any power.
- Low frequencies are not able to travel through the air | They can, but they are hard to send and receive.
- The receiver couldn't hear it | The trouble begins at the antenna.
e: An antenna should be about a quarter of the wavelength. At 1 kHz that is 75 km. And all stations would also share one range.
s: High carrier: short antenna, many channels.
n: What is the wavelength at 100 MHz? | 3 m.
# sc-superhet 2 probetip#run-superhet
What does the mixer in a superheterodyne receiver do?
= It moves each station to the same fixed frequency
- It makes the signal louder | That is mostly done by the amplifier after it.
- It turns the received wave directly into sound | That is the demodulator.
- It removes the noise | A mixer even adds some.
e: One good filter and amplifier at the intermediate frequency then serve all stations.
s: Move the station, not the filter.
n: What is the image frequency? | A second frequency, twice the IF away, that would land at the same place. A filter before the mixer removes it.
# sc-lti 1 probetip
A system gives 2x(t) + 3 for the input x(t). Is it linear?
= No, because of the + 3
- Yes, because its graph is a straight line | Linear means more: input 0 must give output 0.
- Yes, because x isn't squared | The constant already breaks the rule.
- Only for x > 0 | It isn't linear for any range.
e: Double the input and the output doesn't double: 2(2x) + 3 is not 2(2x + 3).
s: Zero in, zero out.
n: What do you know if a system is linear and time-invariant? | Its impulse response tells everything: the output is the convolution with it.
# sc-convolution 2 probetip
Convolution in time becomes what in frequency?
= Multiplication
- Addition | Addition stays addition.
- Convolution | Only one of the two sides is a convolution.
- Differentiation | That becomes a multiplication with jω.
e: So the spectrum of the output is the spectrum of the input times the frequency response.
s: Time: convolve. Frequency: multiply.
n: Why is long filtering often done with an FFT? | Two FFTs, one multiplication and one inverse FFT need fewer steps.
# sc-fir-iir 2 probetip
What is always true for an FIR filter?
= It is stable
- It needs fewer coefficients than an IIR filter | It usually needs many more for the same slope.
- It uses old output values | That is an IIR filter.
- Its phase is never linear | It can be exactly linear. That is a reason to choose it.
e: It adds a finite number of inputs, so its output can't grow without limit.
s: FIR: only inputs. IIR: also old outputs.
n: When is an IIR filter better? | When memory and time are short and the phase doesn't matter.
# sc-poles 2 probetip#run-secondorder
When is a continuous LTI system stable?
= When all poles lie in the left half of the s-plane
- When all zeros lie in the left half of the s-plane | Zeros don't decide stability.
- When all poles lie inside the unit circle | That is the rule for the z-plane.
- When it has no poles at 0 | A pole at +2 would still make it unstable.
e: A pole at s = a adds a part like e^(at). It dies out only if a is negative.
s: Left: dies out. Right: grows.
n: And poles exactly on the imaginary axis? | They give an oscillation that neither grows nor dies: marginally stable, if they are single.
# sc-qpsk 1 probetip#run-qpsk
How many bits does one QPSK symbol carry?
= 2
- 4 | 4 is the number of phases. Two bits are enough to number them.
- 1 | That is BPSK.
- 8 | That would need 256 different symbols.
e: The carrier has 4 phases, and log₂ 4 = 2.
s: Bits = log₂ of the number of symbols.
n: Why not simply use 1024 symbols? | They lie closer together, so less noise is enough to confuse them.
# sc-vswr 2 sidelobe
A line is ended with exactly its characteristic impedance. What is the VSWR?
= 1
- 0 | VSWR is never below 1.
- Infinite | That is an open or a shorted line.
- 50 | That may be the impedance in ohms, not the VSWR.
e: Nothing is reflected, so the voltage is the same everywhere along the line.
s: Matched: 1.
n: How much power comes back at a VSWR of 2? | About 11%.

# sc-energy-power 1 probetip
A sine that goes on for ever is what kind of signal?
= A power signal
- An energy signal | Its energy is infinite. Only its average power is finite.
- Neither of both | Its average power is finite and not 0, so it is a power signal.
- Both at once | That is impossible. A finite energy gives an average power of 0.
e: Periodic signals have a finite average power, here half of the squared amplitude.
s: Ends: energy. Repeats: power.
n: What is a single pulse? | An energy signal.

## microprocessors-embedded
# mp-interrupt-poll 1 busstop#machine-io
A sensor reports something once in a few minutes. Why is an interrupt better than polling?
= The CPU can do other work or sleep in between
- An interrupt needs no program | It needs a service routine.
- Polling can't read sensors | It can, but it asks in vain most of the time.
- An interrupt is never late, not even by a microsecond | It has a delay too, only usually a short one.
e: With polling, the CPU asks again and again. With an interrupt, the device calls.
s: Polling: asking. Interrupt: being called.
n: When is polling the better choice? | When data comes nearly all the time, or when the time must be exactly the same each time.
# mp-isr-short 1
How should an interrupt service routine be written?
= Short, and the long work is done in the main loop
- With a delay loop at its end, so that nothing is missed | Then other interrupts have to wait.
- With printf, to see what happens | printf is slow and often not safe there.
- As long as possible, to finish everything | Then other events are lost.
e: Read the data, set a flag, return. The main program sees the flag and does the rest.
s: In and out.
n: Which keyword do shared variables need? | volatile.
# mp-volatile 1
What does volatile tell the C compiler?
= The value can change by itself, so read it each time
- The value never changes | That is const.
- The variable is stored in flash | That depends on the compiler and on other keywords.
- The variable can be used by two threads at once without a lock | It gives no protection against two at once.
e: Without it, the compiler may keep a copy in a register and never see what an interrupt or a device has written.
s: "Don't trust your copy."
n: Can a variable be const and volatile? | Yes: a status register that the program may only read.
# mp-stack-dir 1 busstop
What happens to SP when the 8086 executes PUSH AX?
= It becomes smaller by 2
- It becomes larger by 2 | The stack grows towards lower addresses.
- It becomes smaller by 1 | A word has two bytes.
- It doesn't change | Then the next PUSH would overwrite AX.
e: SP is lowered by 2 first, then AX is written there. POP does the opposite.
s: PUSH: down. POP: up.
n: What does CALL put on the stack? | The return address: IP, and for a far call also CS.
# mp-segment 1 busstop#machine-segment
Why does the 8086 use segments?
= Its registers have 16 bits, but its addresses 20
- To protect the programs of two users from each other | The 8086 has no protection.
- To make the clock faster | Segments don't change the clock.
- To store data and code on the disk | They are parts of the main memory.
e: Address = segment × 16 + offset. So 16-bit registers reach 1 MB.
s: Shift by four bits and add.
n: Can two different pairs name the same address? | Yes, many. 1000:0010 and 1001:0000 are the same.
# mp-flags 2 busstop
In the 8086, which flag tells that an unsigned addition was too large for the register?
= Carry
- Overflow | That one is for signed numbers.
- Sign | It is only a copy of the highest bit.
- Zero | It tells that the result is 0.
e: FFFF + 1 gives 0 with carry 1. For signed numbers this is −1 + 1 = 0, and overflow stays 0.
s: Unsigned: carry. Signed: overflow.
n: Which jumps belong to signed numbers? | JG and JL. JA and JB are for unsigned ones.
# mp-risc 1
Which is typical for a RISC processor?
= Only load and store touch the memory
- Instructions of many different lengths | That is typical for CISC.
- Very few registers | It usually has many.
- Each instruction does several memory accesses | That is typical for CISC.
e: Simple instructions of equal length fit well into a pipeline. ARM and RISC-V are examples.
s: Load, work in registers, store.
n: Is an Intel processor CISC or RISC? | Outside CISC. Inside, it splits the instructions into simple steps.
# mp-watchdog 1
What is a watchdog timer for?
= It restarts the controller if the program hangs
- It wakes the user in the morning | That is a clock with an alarm.
- It measures the speed of a motor | That is done with an ordinary timer or counter.
- It protects the controller against a too high voltage | That needs a hardware protection.
e: The program must reset the timer regularly. If it doesn't, something is wrong, and the watchdog resets the chip.
s: Feed the dog, or it bites.
n: Why should you not feed it inside a timer interrupt? | The interrupt may still run although the main program hangs.
# mp-i2c-spi 1
Which is an advantage of I²C over SPI?
= Two wires are enough for many devices
- It is faster | SPI is usually faster.
- It can send and receive at the same time | SPI can. I²C can't.
- It needs no pull-up resistors | It does need them.
e: In I²C each device has an address. SPI needs three wires and one select line for each device.
s: I²C: few wires. SPI: speed.
n: What happens if two sensors have the same address? | They answer together. You need a different address, a second bus or a multiplexer.
# mp-pwm 1 probetip#run-pwm
How does PWM change the brightness of an LED?
= It changes the share of time in which it is on
- It changes the voltage slowly | The voltage is always either 0 or full.
- It changes the colour | The colour stays nearly the same.
- It changes the resistance of the LED step by step | It only switches.
e: The eye sees the average. 25% duty cycle looks dimmer than 75%.
s: Always full, but not always on.
n: Why must the frequency not be too low? | Below about 100 Hz people see it flicker.
# mp-debounce 1
A button is pressed once, but the counter goes up by 4. Why?
= The contact bounces
- The controller is too slow | It is so fast that it sees each bounce.
- The button is wired to ground | That is normal with a pull-up resistor.
- The counter overflows | It would then be small, not 4.
e: For a few milliseconds the contact opens and closes several times.
s: One press, many edges.
n: How do you solve it in software? | Read again after about 10 to 20 ms, and count only if the level is still the same.
# mp-endian 2 busstop
0x1234 is stored at address 100 in a little-endian system. Which byte lies at address 100?
= 0x34
- 0x12 | That is big-endian: the large end first.
- 0x43 | The bytes change places, not the digits.
- 0x21 | The bytes change places, not the digits.
e: The low byte comes first: 100 holds 34 and 101 holds 12. x86 and most ARM systems work this way.
s: Little end first.
n: Where does it cause trouble? | When data goes over a network or into a file that another system reads.
# mp-pipeline-hazard 2 busstop#machine-pipeline
ADD R1, R2, R3 is followed by SUB R4, R1, R5. Which problem does a pipeline have here?
= A data hazard
- A control hazard | That comes with jumps.
- A structural hazard | That means that two instructions need the same unit.
- No problem | SUB needs R1 before ADD has written it.
e: Forwarding gives the result of ADD directly to SUB, so the pipeline need not wait.
s: The next one needs what isn't ready yet.
n: When does forwarding not help completely? | After a load: the value comes from memory one step later.

## vlsi-verilog
# vl-blocking 2 regwire
In a clocked always block, which assignment should be used for registers?
= The non-blocking one, <=
- The blocking one, = | Then the order of the lines decides, and a shift register can lose a stage.
- assign | It belongs outside an always block.
- Either, it makes no difference | It does, as soon as one register reads another.
e: With <= all right sides are read first, and all registers change together, as in real hardware.
s: Clocked: <=. Combinational: =.
n: What does "q1 = d; q2 = q1;" build? | One stage of delay in place of two, because q2 gets the new q1.
# vl-latch 2 regwire
An always @(*) block has an if without an else. What may the synthesis tool build?
= A latch
- A flip-flop | For that a clock edge is needed.
- Nothing, it reports an error | It is allowed, and often only a warning appears.
- An AND gate | The old value must be kept, and a gate can't do that.
e: If the condition is false, the output must keep its value. That needs memory.
s: Not assigned = remembered.
n: How do you avoid it? | Give each output a default value at the top of the block.
# vl-wire-reg 1 regwire
Which statement about reg in Verilog is right?
= It doesn't always become a register
- It is always a flip-flop | In a combinational always block it becomes plain logic.
- It can't be used in an always block | That is just where it is needed.
- It is the same as wire | A wire is driven by assign or by a module, not in an always block.
e: reg only means that the value is set in an always or initial block. What is built depends on the code.
s: reg is a word of the language, not a part.
n: What did SystemVerilog do about this confusion? | It has the type logic, which can be used for both.
# vl-synth 1 regwire
Which line can't become hardware?
= #10 a = b;
- assign a = b & c; | It is an AND gate.
- if (sel) y = a; else y = b; | It is a multiplexer.
- q <= q + 1; | In a clocked block it is a counter.
e: A delay of 10 units exists only in simulation. Synthesis ignores it.
s: Delays with # are for testbenches.
n: What else is only for simulation? | initial blocks in most chips, $display and $finish.
# vl-nmos-pass 2
An NMOS transistor passes a 1 from drain to source with VDD at its gate. What arrives?
= VDD minus the threshold voltage
- Full VDD | The transistor switches off when VGS reaches the threshold.
- 0 V | It passes a 0 well, and a 1 weakly.
- Half of VDD | The loss is the threshold, not a half.
e: Therefore pull-up networks use PMOS, and a transmission gate uses both kinds.
s: NMOS: strong 0. PMOS: strong 1.
n: How many transistors has a CMOS NAND with 2 inputs? | Four: two PMOS in parallel and two NMOS in series.
# vl-nand-nor 2 probetip#run-cmos
Why do chip designers prefer NAND to NOR in CMOS?
= NOR has the slow PMOS transistors in series
- NOR needs twice as many transistors as NAND | Both need four for two inputs.
- NAND uses only NMOS | It uses both kinds.
- NOR isn't a universal gate | It is one too.
e: Holes move more slowly than electrons. In series, the PMOS would have to be very wide.
s: Slow ones must not stand in a row.
n: Where are the PMOS in a NAND? | In parallel.
# vl-fpga-asic 1
A company needs 200 pieces, and the design may still change. FPGA or ASIC?
= FPGA
- ASIC, because it is cheaper | One piece is cheap, but the masks cost a fortune.
- ASIC, because it can be changed later | It can't be changed at all.
- Neither, because 200 are too few for a chip | An FPGA is bought ready-made and only programmed.
e: An ASIC pays off with very large numbers, or when speed and power decide.
s: Few and changing: FPGA. Many and fixed: ASIC.
n: What is inside an FPGA? | Small look-up tables, flip-flops, memory blocks and switches between them.
# vl-critical 2 regwire
What decides the highest clock frequency of a chip?
= The slowest path between two flip-flops
- The number of transistors | A large chip can be fast if its paths are short.
- The average of all paths | One slow path is enough to get a wrong value.
- The size of the package | It matters for pins and heat, not for this.
e: Period ≥ clock-to-output + logic + setup time of the slowest path. It is called the critical path.
s: The slowest walker sets the pace.
n: How do you make it faster without a faster gate? | Put a register in the middle: pipelining.
# vl-fsm-reset 1 regwire
Why does a state machine need a reset?
= After power-on its state is unknown
- To save power | A reset saves none.
- To make it a Moore machine | That depends on the outputs.
- Because the clock would stop otherwise | The clock runs on its own.
e: The flip-flops come up as 0 or 1 by chance, perhaps in a state that isn't used at all.
s: Without a start, no way.
n: What does "default" in the case statement protect from? | From staying in a state that should never happen.
# vl-testbench 1 regwire
What is a testbench?
= A module that feeds a design and checks its outputs
- The table on which the chip lies | It is code, not furniture.
- A part of the finished chip | It is never built.
- The list of all pins | That is a constraints file.
e: It makes the clock, sets inputs, waits and compares. It has no ports of its own.
s: Outside: the tester. Inside: the device under test.
n: What makes a good testbench? | It checks by itself and says pass or fail, so nobody has to read waves.
`;
