// What the short names in the theory tables mean. "lab:name" goes before "name".
const T = `fdnr:D|value of the D element
fmmod:beta|modulation index: deviation / message frequency
scrrc:alpha|firing angle
ontemp:Vhigh|upper switching voltage
ontemp:Vlow|lower switching voltage
cro:Vhalf|voltage behind the divider, peak to peak
maxwell:Q|quality factor of the coil
hay:Q|quality factor of the coil
qmeter:Q|quality factor of the coil
qmetercap:Q|quality factor of the coil
wien:f0|frequency of the oscillation
phaseshift:f0|frequency of the oscillation
qmeter:f0|frequency at which the coil resonates
dpsk:Vhigh|output voltage for a 1
qpsk:Vline|size of the sum of both carriers
Vout|output voltage
f0|natural or resonant frequency
resonance:f0|resonant frequency
fc|cut-off frequency: here the output has fallen by 3 dB
Vpeak|highest voltage
Q|quality factor: how sharp the resonance is
Vdc|average (DC) value
Av|voltage gain: output divided by input
re|small resistance inside the emitter, 26 mV / IE
IL|current through the load
scrlatch:IL|current through the load
IC|collector current
alpha|IC / IE, a little less than 1
leadnet:alpha|how much low frequencies are weakened
scrhalf:alpha|firing angle
scrsemi:alpha|firing angle
scrfull:alpha|firing angle
scrujt:alpha|firing angle
tau|time constant: after it, 63 % of the change is done
D|duty: the part of each period in which the output is high
yparallel:D|help value for the T network
abcd:D|D of the ABCD parameters
hay:D|loss factor of the coil (1/Q)
Vrms|effective value: heats a resistor like this DC voltage
VE|voltage at the emitter
A|total gain
yparallel:A|A of the ABCD parameters
abcd:A|A of the ABCD parameters
I|current
Pout|power in the load
beta|current gain: IC / IB
astable:beta|part of the output that is fed back
lagnet:beta|how much high frequencies are weakened
ID|drain current
w|angular frequency, 2πf
gainlow|gain at low frequencies
Vmessage|size of the message that comes back
I2|current through R2
sctest:I2|current in the secondary winding
trafoload:I2|current in the secondary winding
Vb|voltage at point b
superposition:Vb|part of the output that comes from V2 alone
Isc|current when the output is shorted
Vc|voltage at point c
pll:Vc|control voltage of the VCO
afc:Vc|control voltage of the VCO
zeta|damping ratio: below 1 it swings, at 1 and above it doesn't
phi|phase angle between voltage and current
lissphase:phi|phase between the two waves
Ip|current in the primary winding
eff|efficiency: useful power / power taken in
efficiency|efficiency: useful power / power taken in
Vm|peak after the diode drop
ripple|size of the remaining AC
halfwave:ripple|ripple factor: AC part / DC part
fullwave:ripple|ripple factor: AC part / DC part
Vtop|highest voltage of the output
Vpp|from the lowest to the highest point
IB|base current
Iout|output current
gm|transconductance: change of ID for each volt at the gate
f|frequency
sallenkey:slope|fall for each tenfold frequency, in dB
differentiator:slope|how fast the input rises
pwm:slope|average output for each volt of input
A0|gain far below the cut-off
T|length of one period
mono555:T|length of the pulse
fout|frequency of the output
Runknown|the resistance that the bridge finds
Vaverage|average of the output
deviation|how far the frequency moves to each side
lockrange|how far the frequency may move without losing lock
fIF|intermediate frequency
duty|the part of each period in which the output is high
fdata|frequency of the data
Idc|average current
ripplecurrent|swing of the coil current
Va|voltage at point a
superposition:Va|part of the output that comes from V1 alone
Imax|largest current
I0|current at the start
octest:I0|current without a load
Rcrit|resistance at which the swinging just stops
tpeak|time of the first peak
XL|reactance of the coil
XC|reactance of the capacitor
Z|impedance: resistance and reactance together
BW|bandwidth between the two −3 dB points
bandwidth|width between the two −3 dB points
Cneeded|capacitor that is needed
Lneeded|coil that is needed
Vline|voltage between two lines
Is|current in the secondary winding
zenerreg:Is|current through the series resistor
Y11|input admittance, output shorted
Y21|forward transfer admittance
Y22|output admittance, input shorted
Y12|backward transfer admittance
YT11|Y11 of the T network alone
Yp11|Y11 of the π network alone
B|B of the ABCD parameters
C|C of the ABCD parameters
check|AD − BC, must be 1
ratio|frequency ratio of the two waves
octest:ratio|turns ratio
Iz|current through the Zener diode
Vbottom|lowest voltage of the output
Vmin|lowest voltage
reg7805:Vmin|smallest input that still gives 5 V
Amid|gain in the middle of the band
fH|upper cut-off frequency
fL|lower cut-off frequency
IE|emitter current
Aout|gain at the output
Ad|gain for the difference of the two inputs
Rin|input resistance
Rout|output resistance
k|help value
uaf:k|part of the band-pass output that is fed back
VG|voltage at the gate
Vov|gate voltage above the threshold
Vp|peak of the output voltage
Vlow|lower voltage
reg7805:Vlow|output when the input is too low
Pheat|power that heats the part
Vref|reference voltage
potdetector:Vref|voltage for the wanted position
Vact|voltage for the real position
Iload|current through the load
VP|voltage at which the UJT fires
Vsat|largest output of the op-amp
funity|frequency at which the gain is 1
Aunity|gain at that frequency, with the extra resistor
Ahigh|gain at high frequencies
Alow|gain at low frequencies
step|size of one step
logamp:step|change of the output for a tenfold input
Vavg|average of the output
gain10|gain at ten times the cut-off frequency
wm|frequency with the largest phase shift
phim|largest phase shift
error|difference between wanted and real
dmm:error|error caused by the meter itself
Vhigh|upper voltage
gain|gain
Lunknown|the inductance that the bridge finds
Cunknown|the capacitance that the bridge finds
RT|resistance at this temperature
Vdiff|difference of the two secondary voltages
capturerange|how near the frequency must be to lock at first
fimage|unwanted frequency that gives the same IF
VIF|size of the IF signal
Von|voltage across the thyristor while it is on
ripplevoltage|swing of the output voltage
Icoil|average current in the coil
VR1|voltage across R1
VR2|voltage across R2
VR3|voltage across R3
I1|current through R1
I3|current through R3
Itotal|current from the source
Vopen|output voltage without a load
Rp|R2 and the load in parallel
Vload|output voltage with the load
Vboth|both parts added
Vth|Thevenin voltage: the open output
Rth|Thevenin resistance
In|Norton current: the shorted output
Rn|Norton resistance
Pmax|largest power that the load can get
VM|voltage of the one source that replaces all three
RM|resistance of that source
R4bal|R4 for a balanced bridge
I12|current in branch 2, source in branch 1
I21|current in branch 1, source in branch 2
Ra|star resistor at a
Rb|star resistor at b
Rdelta|resistance between a and b, delta
Rstar|the same, star
V1tau|voltage after one time constant
Vcharge|voltage one time constant after the step
Vfull|voltage at the end of the charging
Vleft|what is left after one time constant
Iback|first current when it discharges
Ifinal|current at the end
Irms|effective current
Imotor|current of the motor alone
pf1|power factor before the correction
pf|power factor
Iline|line current after the correction
Vph|voltage between a line and neutral
Iph|current in one phase
Vl|voltage between two lines
Il|current in a line
W1|reading of the first wattmeter
W2|reading of the second wattmeter
Ptotal|power of all three phases
Vs|voltage of the secondary winding
Z11|input impedance, output open
Z21|forward transfer impedance
Z22|output impedance, input open
Z12|backward transfer impedance
h11|input impedance, output shorted
h21|current gain, output shorted
h12|backward voltage ratio, input open
h22|output admittance, input open
angle|help angle for the time of the peak
V0|voltage on the low-voltage side
W0|power without a load: the iron loss
Im|magnetising current
Zeq|impedance seen from the primary side
Wsc|power with a shorted output: the copper loss
Req|resistance of both windings, seen from one side
Xeq|leakage reactance of both windings, seen from one side
E2|secondary voltage without a load
R2|winding resistance seen from the secondary side
V2|secondary voltage with the load
regulation|how much the voltage falls with the load
Piron|loss in the iron core
Pcopper|loss in the windings
Ilin|peak current if the core didn't saturate
Ipeak|peak current with saturation
crest|peak / effective value of a sine
Rstatic|voltage / current at this point
Rdynamic|slope of the curve at this point
Vz|Zener voltage
Vripple|swing left after the capacitor
VEB|voltage between emitter and base
VB|voltage at the base
VC|voltage at the collector
VCE|voltage between collector and emitter
VCEsat|voltage left across the closed switch
Zin|input impedance
Chigh|capacitance at the input, with the Miller effect
Zin2|input impedance of the second stage
A1|gain of the first stage
A2|gain of the second stage
Atotal|gain of both stages together
VC1|collector voltage of the first stage
Vq|output voltage without a signal
Adc|gain for DC
Rin2|load, seen through the transformer
Ac|gain up to the transformer
Iref|the current that is copied
Vswitch|input voltage at which it switches
rbase|resistance seen at the base
Ai|current gain
VGS|voltage between gate and source
Pdc|power from the supply
Pac|power of the signal in the load
Vpos|positive output
Vneg|negative output
eta|stand-off ratio of the UJT
RBB|resistance between the two bases
UTP|upper switching point
LTP|lower switching point
Apass|gain in the passband
Amin|smallest gain at which it oscillates
thigh|time with a high output
tlow|time with a low output
Vcommon|output when both inputs are equal
Aten|gain at ten times the frequency
meansquare|mean of the squared input
compare|effective value, calculated from the input
Lsim|the coil that the circuit imitates
gainhigh|gain at high frequencies
gaintenth|gain at a tenth of the frequency
gain3|gain at three times the frequency
Vt2|second switching level
Vt3|third switching level
VOH|high output voltage
IIL|current out of an input that is low
Irtl|current of the RTL gate with a low output
Inmos|current of the NMOS gate with a low output
Vmid|half of the supply
pole|the pole of the transfer function
tr|rise time from 10 % to 90 %
wn|natural angular frequency
overshoot|how far it goes above the final value
tp|time of the first peak
Kp|proportional gain
Ki|integral gain
Kd|derivative gain
Istep|change of the output by the integral part
Vsilicon|voltage across the silicon diode
Vschottky|voltage across the Schottky diode
Psilicon|power lost in the silicon diode
Pschottky|power lost in the Schottky diode
Ired|current of the red LED
Iyellow|current of the yellow LED
Igreen|current of the green LED
Iblue|current of the blue LED
Rblue|resistor that gives blue the same current
ICmax|largest collector current with this base current
Pfull|heat in the transistor when fully on
IChalf|current when it is only half on
Phalf|heat in the transistor when only half on
Ron1|resistance of the first MOSFET when on
Ron2|resistance of the second MOSFET when on
Iweak|current that the first one allows at 3.3 V
Istrong|current through the second one at 3.3 V
fmax|highest frequency without distortion
Vtriangle|size of the triangle that is left
Vfast|what a fast op-amp gives
Eoffset|output error from the offset voltage
Ebias|output error from the bias current
Vgood|error with a precision op-amp
Vfet|error with a FET op-amp
f10|bandwidth of the first amplifier
f100|bandwidth of the second amplifier
ffast|bandwidth with a faster op-amp
CMRR741|common mode rejection of the 741
CMRR082|common mode rejection of the TL082
ratio741|the same as a plain ratio
Ploss|power that heats the regulator
Vldo|output of the LDO
Vstandard|output of the standard regulator
lowestldo|smallest input for the LDO
lowest7805|smallest input for the 7805
Iown|current that the LDO needs for itself
tand|loss factor of the capacitor
Lcoil|inductance found from the resonance
Ctotal|capacitance that is needed for resonance
Vhalf|half of the peak-to-peak value
Vsine|effective value of the sine
Vsquare|effective value of the square wave
Vtri|effective value of the triangle
form|form factor of a sine
fy|unknown frequency
Yratio|height at the middle / full height
Vtrue|voltage without the meter
Vmeter|voltage with the meter connected
Rgauge|resistance of the strain gauge
force|force on the beam
Vbridge|output of the bridge
Rback|resistance found from the output
temp|temperature found from the output
Vtc|voltage of the thermocouple
RL|resistance of the LDR in this light
Iphoto|current made by the light
Ibase|base current made by the light
Voc|voltage of the open cell
m|modulation index: 1 is the most without distortion
Vmax|highest point of the envelope
sidebands|part of the power that lies in the sidebands
RCmax|largest time constant that still follows the message
RC|time constant of the detector
fcarrier|frequency without a message
Carson|bandwidth by Carson's rule
fhighest|highest frequency that occurs
ffree|frequency of the VCO alone
flocked|frequency of the VCO when locked
highest|highest frequency that keeps lock
lowest|lowest frequency that keeps lock
drift|how far the oscillator is off
fcorrected|frequency after the correction
ftank|frequency to which the output is tuned
f1|frequency at which the boost begins
Af1|gain at that frequency
Vctl|control voltage
f3|three times the input frequency
dutymax|largest duty
width|length of one pulse
shift|largest shift of a pulse in time
Vask|size of the signal for a 1
Venvelope|voltage after the detector
Vchannel|size of one channel in the sum
gainfilter|gain of the filter for the wrong channel
fspace|frequency for a 0
fmark|frequency for a 1
h|modulation index
Bandwidth|bandwidth that the signal needs
Vpsk|size of the signal
Tbit|length of one bit
waves|waves of the carrier in one bit
Vstream|size of one stream
Vslot|output during its own time slot
Vblock|voltage that it blocks without a gate pulse
Ion|current after the gate pulse
Vbreakover|voltage at which it fires without a gate
Ihold|current below which it switches off
Igate|gate current
fripple|frequency of the ripple
Vlowest|lowest voltage at the load
toff|time in which it must recover
Vreverse|reverse voltage at the switch-off
fload|frequency at the load
Vfire|voltage at which the protection fires
Vafter|voltage that is left after that
Ishort|current that then blows the fuse
tclip|time at which the clipped voltage is full
tfire|time from the start of the half wave to the pulse
samplehold:N|samples taken in each period
Vheld|the input at the moment the switch opened
tacq|time the capacitor needs to come within 0.1 % of the input
fN|half the sampling frequency: the highest one that survives
falias|frequency that comes out: the distance to the nearest multiple of the clock
Vwanted|size of the wanted signal behind the filter
antialias:Vleft|size of the whistle behind the filter
Valias|size of the wrong 100 Hz wave in the output
rebuild:x|half the angle that the signal turns in one clock
Vsignal|size of the signal in the steps
Vimage|size of the first image in the steps
rebuild:Vleft|size of this image behind the filter
scres:Q|charge that moves on each clock
scres:Req|the resistor that would pass the same current
scres:Vout|average of the output
scfilter:a|part of the difference that is carried over on each clock
scfilter:fc|cut-off frequency, set by the clock and two capacitors
scfilter:w|angle that the signal turns in one clock
scfilter:Vout|size of the output
movavg:x|half the angle that the signal turns in one clock
movavg:H|size of the output compared with the samples
fzero|the first frequency that disappears completely
firdiff:x|half the angle that the signal turns in one clock
firdiff:H|size of the output compared with the samples
firdiff:Vdc|what is left of the steady part of the input
iir1:a|weight of the new input
y1|output after the first clock behind the step
y2|output after the second clock
y4|output after the fourth clock
digsine:f|frequency of the sine
V7|size of the 7th harmonic in the steps
digsine:fc|cut-off frequency of the low-pass
Vre|real part: the average behind U1
Vim|imaginary part: the average behind U2
dftbin:A|size of the input, found from both parts
nmosout:Vsat|above this voltage the transistor is saturated
Ilin|current at VDS = 1 V, where it acts like a resistor
nmosout:ID|current in saturation, at VDS = 5 V
pmostransfer:ID|current at VSG = 3 V
invloads:Vhigh|the best 1 that the NMOS load can give
Ires|current that the resistor load wastes while the output is 0
tHL|time until the output has fallen to the half
passgate:Vmax|the best 1 that a single NMOS lets through
Vtg|the transmission gate loses nothing
Vset|Q after the pulse at S
Vreset|Q after the pulse at R
cmosdlatch:Vq|Q keeps this value after EN has gone low
Vone|Q after a 1 was stored
Vzero|Q after a 0 was stored
Vcell|voltage of the cell after writing a 1
Vread|what is left of it on the bit line when it is read
Vpre|output after the precharge
domino:Vhigh|the static inverter gives the full supply voltage
Vdrop|voltage when the charge has spread over both capacitors
tdirect|delay of the small inverter that drives the load alone
VH|a rising input must reach this
VL|a falling input must reach this
Vhys|distance between the two thresholds
mosmirror:Vgs|gate voltage that belongs to the reference current
mosdiffpair:Vov|gate voltage above the threshold
mosdiffpair:Av|gain at one output
opamp2:Vgs|gate voltage of M8, M5 and M7
I5|current of the tail transistor M5
opamp2:SR|slew rate: how fast the output can rise
ringosc:tp|delay of one stage, if its input had a sharp edge
fsharp|frequency if every edge were sharp: an upper limit
tstage|the real delay of one stage
Vend|the follower ends at the voltage of the input`;
const M = new Map(T.split('\n').map(l => { const i = l.indexOf('|'); return [l.slice(0, i), l.slice(i + 1)]; }));
export const wordsOf = (lab, n) => M.get(lab + ':' + n) || M.get(n) || ''; export const ALL = M;
