// Pages that show the complete code of the programs inside RegWire, BusStop and PatchCord, one page per topic.
// Used by scripts/tools.js (builds the pages) and src/pages/LabPrograms.jsx (links to them).
// `group` must match the group name in the tool's own data file.
export const PROGRAM_PAGES = [
  { tool: 'regwire', dir: 'programs', slug: 'basic-gates', group: 'Basics', label: 'Verilog: gates and basics' },
  { tool: 'regwire', dir: 'programs', slug: 'combinational-circuits', group: 'Combinational', label: 'Verilog: adders, multiplexers, decoders, ALU' },
  { tool: 'regwire', dir: 'programs', slug: 'flip-flops-and-counters', group: 'Clocked', label: 'Verilog: flip-flops, registers, counters' },
  { tool: 'regwire', dir: 'programs', slug: 'state-machines', group: 'State machines', label: 'Verilog: state machines' },
  { tool: 'regwire', dir: 'programs', slug: 'memory-uart-processor', group: 'Memory and projects', label: 'Verilog: RAM, FIFO, UART, processor' },
  { tool: 'busstop', dir: 'programs', slug: 'first-programs', group: 'First steps', label: '8086: first programs' },
  { tool: 'busstop', dir: 'programs', slug: 'arithmetic', group: 'Arithmetic', label: '8086: arithmetic' },
  { tool: 'busstop', dir: 'programs', slug: 'bit-manipulation', group: 'Bits and logic', label: '8086: bits and logic' },
  { tool: 'busstop', dir: 'programs', slug: 'arrays-and-strings', group: 'Arrays and strings', label: '8086: arrays, sorting, strings' },
  { tool: 'busstop', dir: 'programs', slug: 'keyboard-and-display', group: 'Keyboard and screen', label: '8086: keyboard and display' },
  { tool: 'busstop', dir: 'programs', slug: 'procedures-stack-interrupts', group: 'Stack, procedures and more', label: '8086: procedures, stack, interrupts' },
  { tool: 'busstop', dir: 'programs', slug: '8085-programs', group: '8085 programs', label: 'Microprocessors: 8085 programs' },
  { tool: 'patchcord', dir: 'configs', slug: 'basic-router-switch', group: 'First steps', label: 'Networks: basic router and switch set-up' },
  { tool: 'patchcord', dir: 'configs', slug: 'vlan-spanning-tree', group: 'Switches and VLANs', label: 'Networks: VLANs and spanning tree' },
  { tool: 'patchcord', dir: 'configs', slug: 'static-routing', group: 'Static routing', label: 'Networks: static routes' },
  { tool: 'patchcord', dir: 'configs', slug: 'rip-ospf-eigrp', group: 'Routing protocols', label: 'Networks: RIP, OSPF, EIGRP' },
  { tool: 'patchcord', dir: 'configs', slug: 'dhcp-dns-nat', group: 'Addresses, names and NAT', label: 'Networks: DHCP, DNS, NAT' },
  { tool: 'patchcord', dir: 'configs', slug: 'access-lists', group: 'Access lists', label: 'Networks: access lists' },
  { tool: 'patchcord', dir: 'configs', slug: 'wifi-access-point', group: 'Wi-Fi', label: 'Networks: Wi-Fi, WPA2 and guest networks' },
  { tool: 'patchcord', dir: 'configs', slug: 'network-security', group: 'Network security', label: 'Cyber security: attacks and defences' },
  { tool: 'patchcord', dir: 'configs', slug: 'ipv6-and-complete-networks', group: ['IPv6', 'Complete networks'], label: 'Networks: IPv6 and complete networks' },
];
