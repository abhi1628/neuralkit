// Made by build.mjs from content/labs. Edit those files, then run: node build.mjs
export const labs = [
 {
  "id": "two-pcs",
  "name": "Two PCs and one cable",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 280,
    "y": 260
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 720,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0     ! address and subnet mask"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.11 255.255.255.0     ! same network, different last number"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2"
  ],
  "given": [],
  "note": "The smallest network there is. Give both PCs an address in the same network, then ping.",
  "try": "Give PC2 the address 192.168.2.11 and ping again. Why does it fail?",
  "viva": [
   "What must match for two PCs to talk directly?",
   "The network part of their addresses. With the mask 255.255.255.0, the first three numbers must be the same."
  ],
  "group": "First steps"
 },
 {
  "id": "hub",
  "name": "A hub repeats everything",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 140
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 800,
    "y": 140
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 500,
    "y": 460
   },
   {
    "n": "H1",
    "t": "hub",
    "x": 500,
    "y": 220
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "H1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "H1",
    "f0/2"
   ],
   [
    "PC3",
    "f0",
    "H1",
    "f0/3"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.11 255.255.255.0"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.1.12 255.255.255.0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC1 PC3"
  ],
  "given": [],
  "note": "Press Ping and watch. The hub sends every frame to every PC, even to those that don't need it.",
  "try": "Ping again. Unlike a switch, a hub never learns.",
  "viva": [
   "At which layer does a hub work?",
   "Layer 1, the physical layer. It repeats bits and doesn't look at addresses."
  ],
  "group": "First steps"
 },
 {
  "id": "switch",
  "name": "A switch learns",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 140
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 800,
    "y": 140
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 500,
    "y": 460
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 220
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/3"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.11 255.255.255.0"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.1.12 255.255.255.0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC3 PC1"
  ],
  "given": [],
  "note": "The first frame is flooded. After that, the switch knows where each PC is. Watch its MAC table grow.",
  "try": "Type \"clear mac address-table dynamic\" on S1 and ping again.",
  "viva": [
   "How does a switch fill its MAC address table?",
   "It looks at the source address of every frame that comes in and remembers the port."
  ],
  "group": "First steps"
 },
 {
  "id": "same-subnet",
  "name": "Same switch, different subnets",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 130
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 200,
    "y": 390
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 800,
    "y": 130
   },
   {
    "n": "PC4",
    "t": "pc",
    "x": 800,
    "y": 390
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "PC4",
    "f0",
    "S1",
    "f0/4"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.128    ! network 192.168.1.0/25"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.20 255.255.255.128"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.1.130 255.255.255.128   ! network 192.168.1.128/25"
    ]
   },
   {
    "d": "PC4",
    "lines": [
     "ip 192.168.1.140 255.255.255.128"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC3 PC4",
   "noping PC1 PC3"
  ],
  "given": [],
  "note": "All four PCs are on one switch, but the mask divides them into two networks.",
  "try": "Change every mask to 255.255.255.0. Now all four can talk.",
  "viva": [
   "What are the usable addresses of 192.168.1.128/26?",
   "192.168.1.129 to 192.168.1.190. The first address is the network and the last is the broadcast."
  ],
  "group": "First steps"
 },
 {
  "id": "router",
  "name": "A router joins two networks",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 300
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 320,
    "y": 300
   },
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 160
   },
   {
    "n": "S2",
    "t": "switch",
    "x": 680,
    "y": 300
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 880,
    "y": 300
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "S2",
    "g0/1"
   ],
   [
    "S2",
    "f0/1",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1    ! the last one is the default gateway"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0                               ! the side of PC1",
     " ip address 192.168.1.1 255.255.255.0        ! this is PC1's gateway",
     " no shutdown                                 ! switch it on",
     "interface g0/1                               ! the side of PC2",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC2 PC1"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "PC1 and PC2 are in different networks, so they need a router. Its two interfaces are their gateways.",
  "try": "Type \"show ip route\" on R1. Which two networks are marked C?",
  "viva": [
   "Why must every router interface have \"no shutdown\"?",
   "Router interfaces are switched off by default. Switch ports are on by default."
  ],
  "group": "First steps"
 },
 {
  "id": "gateway",
  "name": "The default gateway",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 300
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 320,
    "y": 300
   },
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 160
   },
   {
    "n": "S2",
    "t": "switch",
    "x": 680,
    "y": 300
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 880,
    "y": 300
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "S2",
    "g0/1"
   ],
   [
    "S2",
    "f0/1",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0",
     "gateway 192.168.1.1               ! the address of R1 on this side"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0",
     "gateway 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC2 PC1"
  ],
  "given": [
   "R1"
  ],
  "note": "The router is ready, but the PCs don't know about it. Tell each PC its gateway.",
  "try": "Set a gateway from the wrong network and read what the PC says.",
  "viva": [
   "What is a default gateway?",
   "The router in the PC's own network. The PC sends everything there that is not for its own network."
  ],
  "group": "First steps"
 },
 {
  "id": "names",
  "name": "Name, passwords and banner",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 250,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 700,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "hostname College                  ! the prompt changes at once",
     "enable secret jabalpur            ! needed to enter privileged mode",
     "no ip domain-lookup               ! typing mistakes are not treated as names",
     "banner motd #Only for students of the lab#",
     "line console 0                    ! the console cable",
     " password lab",
     " login                            ! without login, the password is never asked"
    ]
   }
  ],
  "tests": [
   "has R1 ^hostname College || The router is named College",
   "has R1 ^enable secret || There is a secret for privileged mode",
   "has R1 banner motd || There is a banner",
   "has R1 line console 0\\n password \\S+\\n login || The console asks for a password"
  ],
  "given": [
   "PC1"
  ],
  "note": "The first things to do on any new router. After this, \"enable\" asks for a password.",
  "try": "Type \"service password-encryption\" and look at \"show running-config\" again.",
  "viva": [
   "What is the difference between enable password and enable secret?",
   "The secret is stored as a hash that can't be turned back. The password is stored as plain text, or with a weak code."
  ],
  "group": "First steps"
 },
 {
  "id": "telnet",
  "name": "Control a router from far away",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 250,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 700,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "enable secret jabalpur",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "line vty 0 4                      ! five connections at the same time, 0 to 4",
     " password lab",
     " login",
     " transport input telnet"
    ]
   }
  ],
  "tests": [
   "ping PC1 R1",
   "tcp PC1 R1 23"
  ],
  "given": [
   "PC1"
  ],
  "note": "From PC1, type \"telnet 192.168.1.1\". The password is lab. Type \"exit\" to come back.",
  "try": "Remove \"login\" and \"password\" and try again.",
  "viva": [
   "Why is Telnet unsafe?",
   "Everything travels as plain text, even the password. SSH encrypts it."
  ],
  "group": "First steps"
 },
 {
  "id": "ssh",
  "name": "Safer: SSH",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 250,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 700,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "hostname R1",
     "ip domain-name college.local      ! needed to name the keys",
     "crypto key generate rsa           ! makes the keys",
     "ip ssh version 2",
     "username admin secret lab         ! the user who may log in",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "line vty 0 4",
     " login local                      ! use the user names above",
     " transport input ssh              ! no more Telnet"
    ]
   }
  ],
  "tests": [
   "tcp PC1 R1 22",
   "notcp PC1 R1 23"
  ],
  "given": [
   "PC1"
  ],
  "note": "SSH needs a name, a domain, keys and a user. From PC1, type \"ssh 192.168.1.1\" and log in as admin with the password lab.",
  "try": "Try Telnet now. It is refused.",
  "viva": [
   "Why does SSH need a domain name on the router?",
   "The keys are named after the host name and the domain name, so both must be set first."
  ],
  "group": "First steps"
 },
 {
  "id": "switch-ip",
  "name": "An address for the switch",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 300
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 320,
    "y": 300
   },
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 160
   },
   {
    "n": "S2",
    "t": "switch",
    "x": 680,
    "y": 300
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 880,
    "y": 300
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "S2",
    "g0/1"
   ],
   [
    "S2",
    "f0/1",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "interface vlan 1                          ! a virtual interface for managing the switch",
     " ip address 192.168.1.2 255.255.255.0",
     " no shutdown",
     "ip default-gateway 192.168.1.1            ! to answer devices in other networks"
    ]
   }
  ],
  "tests": [
   "ping PC1 S1",
   "ping PC2 S1"
  ],
  "given": [
   "PC1",
   "PC2",
   "R1"
  ],
  "note": "A switch works without an address. It needs one only so that you can reach it. The address goes on VLAN 1.",
  "try": "Remove \"ip default-gateway\" and ping S1 from PC2.",
  "viva": [
   "Why does a layer 2 switch need a default gateway?",
   "So that it can answer an administrator who is in another network. It isn't used for the traffic of the PCs."
  ],
  "group": "First steps"
 },
 {
  "id": "vlan",
  "name": "One switch, two VLANs",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 180,
    "y": 120
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 180,
    "y": 400
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 820,
    "y": 120
   },
   {
    "n": "PC4",
    "t": "pc",
    "x": 820,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "PC4",
    "f0",
    "S1",
    "f0/4"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.1 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.2 255.255.255.0"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.1.3 255.255.255.0"
    ]
   },
   {
    "d": "PC4",
    "lines": [
     "ip 192.168.1.4 255.255.255.0"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10                           ! create the VLAN first",
     " name TEACHERS",
     "vlan 20",
     " name STUDENTS",
     "interface range f0/1 - 2          ! both ports at once",
     " switchport mode access           ! a port for one device",
     " switchport access vlan 10",
     "interface range f0/3 - 4",
     " switchport mode access",
     " switchport access vlan 20"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC3 PC4",
   "noping PC1 PC3"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3",
   "PC4"
  ],
  "note": "Teachers and students share a switch but can't reach each other, as if there were two switches.",
  "try": "Move PC3 to VLAN 10 and ping again.",
  "viva": [
   "What is a VLAN?",
   "A virtual LAN: a group of ports that behaves like a separate switch. Broadcasts stay inside it."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "trunk",
  "name": "VLANs across two switches",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 130
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 120,
    "y": 390
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 370,
    "y": 260
   },
   {
    "n": "S2",
    "t": "switch",
    "x": 630,
    "y": 260
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 880,
    "y": 130
   },
   {
    "n": "PC4",
    "t": "pc",
    "x": 880,
    "y": 390
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "S2",
    "g0/1"
   ],
   [
    "PC2",
    "f0",
    "S2",
    "f0/1"
   ],
   [
    "PC4",
    "f0",
    "S2",
    "f0/2"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.1 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.10.2 255.255.255.0"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.10.3 255.255.255.0"
    ]
   },
   {
    "d": "PC4",
    "lines": [
     "ip 192.168.10.4 255.255.255.0"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     "vlan 20",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode trunk            ! carries every VLAN, with tags"
    ]
   },
   {
    "d": "S2",
    "lines": [
     "vlan 10                           ! each switch needs its own VLANs",
     "vlan 20",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode trunk"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC3 PC4",
   "noping PC1 PC4",
   "trunk S1 g0/1"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3",
   "PC4"
  ],
  "note": "One cable carries both VLANs. Each frame gets a tag with its VLAN number. Look for the tag while the packet crosses.",
  "try": "Delete VLAN 20 on S2 with \"no vlan 20\" and ping from PC3 to PC4.",
  "viva": [
   "What is the difference between an access port and a trunk port?",
   "An access port belongs to one VLAN and sends frames without a tag. A trunk carries many VLANs and adds a tag to tell them apart."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "native",
  "name": "Native VLAN and allowed VLANs",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 130
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 120,
    "y": 390
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 370,
    "y": 260
   },
   {
    "n": "S2",
    "t": "switch",
    "x": 630,
    "y": 260
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 880,
    "y": 130
   },
   {
    "n": "PC4",
    "t": "pc",
    "x": 880,
    "y": 390
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "S2",
    "g0/1"
   ],
   [
    "PC2",
    "f0",
    "S2",
    "f0/1"
   ],
   [
    "PC4",
    "f0",
    "S2",
    "f0/2"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.1 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.10.2 255.255.255.0"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.10.3 255.255.255.0"
    ]
   },
   {
    "d": "PC4",
    "lines": [
     "ip 192.168.10.4 255.255.255.0"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     "vlan 20",
     "vlan 99",
     " name NATIVE",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode trunk",
     " switchport trunk native vlan 99          ! no tag for VLAN 99",
     " switchport trunk allowed vlan 10,99      ! VLAN 20 may not cross"
    ]
   },
   {
    "d": "S2",
    "lines": [
     "vlan 10",
     "vlan 20",
     "vlan 99",
     " name NATIVE",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode trunk",
     " switchport trunk native vlan 99",
     " switchport trunk allowed vlan 10,99"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "noping PC3 PC4",
   "has S1 native vlan 99 || S1 uses VLAN 99 as the native VLAN",
   "has S2 native vlan 99 || S2 uses VLAN 99 as the native VLAN"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3",
   "PC4"
  ],
  "note": "The native VLAN travels without a tag. The allowed list keeps other VLANs off the trunk.",
  "try": "Give S2 a different native VLAN than S1. The traffic of VLAN 99 then lands in the wrong VLAN.",
  "viva": [
   "Why should the native VLAN match on both ends?",
   "Untagged frames carry no VLAN number. If the two ends disagree, a frame moves from one VLAN into another."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "stick",
  "name": "Router on a stick",
  "devs": [
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 90
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 290
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 440
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 800,
    "y": 440
   }
  ],
  "cables": [
   [
    "R1",
    "g0/0",
    "S1",
    "g0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.10 255.255.255.0 192.168.10.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.20.10 255.255.255.0 192.168.20.1"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     "vlan 20",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode trunk                    ! the router needs the tags"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " no shutdown                              ! the real port only has to be on",
     "interface g0/0.10                         ! a subinterface for VLAN 10",
     " encapsulation dot1Q 10                   ! the tag it listens to",
     " ip address 192.168.10.1 255.255.255.0",
     "interface g0/0.20",
     " encapsulation dot1Q 20",
     " ip address 192.168.20.1 255.255.255.0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC1 192.168.20.1",
   "vlan S1 f0/1 10",
   "vlan S1 f0/2 20"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "VLANs can talk only through a router. Here one cable does it all: the router gets one subinterface for each VLAN.",
  "try": "Remove \"encapsulation dot1Q 20\" by deleting the subinterface, and ping from PC1 to PC2.",
  "viva": [
   "Why is it called router on a stick?",
   "The router hangs on the switch by a single cable, and all traffic between VLANs goes up and down that cable."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "three-vlans",
  "name": "Three VLANs and a server",
  "devs": [
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 80
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 270
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 160,
    "y": 430
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 470
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 840,
    "y": 430
   }
  ],
  "cables": [
   [
    "R1",
    "g0/0",
    "S1",
    "g0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/11"
   ],
   [
    "SRV",
    "f0",
    "S1",
    "f0/21"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.10 255.255.255.0 192.168.10.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.20.10 255.255.255.0 192.168.20.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.30.10 255.255.255.0 192.168.30.1"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     " name OFFICE",
     "vlan 20",
     " name LAB",
     "vlan 30",
     " name SERVERS",
     "interface range f0/1 - 10",
     " switchport mode access",
     " switchport access vlan 10",
     "interface range f0/11 - 20",
     " switchport mode access",
     " switchport access vlan 20",
     "interface range f0/21 - 24",
     " switchport mode access",
     " switchport access vlan 30",
     "interface g0/1",
     " switchport mode trunk"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " no shutdown",
     "interface g0/0.10",
     " encapsulation dot1Q 10",
     " ip address 192.168.10.1 255.255.255.0",
     "interface g0/0.20",
     " encapsulation dot1Q 20",
     " ip address 192.168.20.1 255.255.255.0",
     "interface g0/0.30",
     " encapsulation dot1Q 30",
     " ip address 192.168.30.1 255.255.255.0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "web PC1 SRV",
   "web PC2 SRV"
  ],
  "given": [
   "PC1",
   "PC2",
   "SRV"
  ],
  "note": "Office, lab and server each have their own VLAN. Everyone can open the web page on the server.",
  "try": "Type \"web 192.168.30.10\" on PC1.",
  "viva": [
   "How many broadcast domains are there in this network?",
   "Three, one for each VLAN."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "port-security",
  "name": "Only one PC on this port",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 130
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 120,
    "y": 390
   },
   {
    "n": "H1",
    "t": "hub",
    "x": 330,
    "y": 260
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 580,
    "y": 260
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 850,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "H1",
    "f0/1"
   ],
   [
    "PC3",
    "f0",
    "H1",
    "f0/2"
   ],
   [
    "H1",
    "f0/3",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.1 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.2 255.255.255.0"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.1.3 255.255.255.0"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "interface f0/1",
     " switchport mode access                       ! port security needs a fixed mode",
     " switchport port-security                     ! turn it on",
     " switchport port-security maximum 1           ! only one device",
     " switchport port-security mac-address sticky  ! remember the first one that appears",
     " switchport port-security violation shutdown"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "noping PC3 PC2",
   "has S1 switchport port-security$ || Port security is on"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "Port f0/1 accepts one device. If PC3 sends through it, the port is shut down. The hub lets two PCs share the port.",
  "try": "Ping from PC3 to PC2. Then bring the port back with \"shutdown\" and \"no shutdown\".",
  "viva": [
   "What are the three violation modes?",
   "Shutdown switches the port off. Restrict drops the frames and counts them. Protect drops them silently."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "stp",
  "name": "Spanning tree stops a loop",
  "devs": [
   {
    "n": "S2",
    "t": "switch",
    "x": 260,
    "y": 350
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 110
   },
   {
    "n": "S3",
    "t": "switch",
    "x": 740,
    "y": 350
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 470
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 920,
    "y": 470
   }
  ],
  "cables": [
   [
    "S1",
    "f0/1",
    "S2",
    "f0/1"
   ],
   [
    "S1",
    "f0/2",
    "S3",
    "f0/1"
   ],
   [
    "S2",
    "f0/2",
    "S3",
    "f0/2"
   ],
   [
    "PC1",
    "f0",
    "S2",
    "f0/10"
   ],
   [
    "PC2",
    "f0",
    "S3",
    "f0/10"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.1 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.2 255.255.255.0"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "spanning-tree vlan 1 priority 4096    ! lower than the default 32768, so S1 wins"
    ]
   },
   {
    "d": "S2",
    "lines": [
     "interface f0/10",
     " spanning-tree portfast               ! a PC can't make a loop, so start at once"
    ]
   },
   {
    "d": "S3",
    "lines": [
     "interface f0/10",
     " spanning-tree portfast"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "root S1 1"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "Three switches in a ring would send a broadcast round for ever. Spanning tree blocks one port. Make S1 the root.",
  "try": "Type \"show spanning-tree\" on S3. Which port is BLK?",
  "viva": [
   "How is the root bridge chosen?",
   "The lowest bridge ID wins: first the priority, then the MAC address."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "stp-vlans",
  "name": "A different root for each VLAN",
  "devs": [
   {
    "n": "S1",
    "t": "switch",
    "x": 300,
    "y": 120
   },
   {
    "n": "S2",
    "t": "switch",
    "x": 700,
    "y": 120
   },
   {
    "n": "S3",
    "t": "switch",
    "x": 500,
    "y": 330
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 300,
    "y": 470
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 700,
    "y": 470
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 80,
    "y": 120
   },
   {
    "n": "PC4",
    "t": "pc",
    "x": 920,
    "y": 120
   }
  ],
  "cables": [
   [
    "S1",
    "g0/1",
    "S2",
    "g0/1"
   ],
   [
    "S1",
    "f0/1",
    "S3",
    "f0/1"
   ],
   [
    "S2",
    "f0/1",
    "S3",
    "f0/2"
   ],
   [
    "PC1",
    "f0",
    "S3",
    "f0/10"
   ],
   [
    "PC2",
    "f0",
    "S3",
    "f0/20"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/10"
   ],
   [
    "PC4",
    "f0",
    "S2",
    "f0/20"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.1 255.255.255.0"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.10.3 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.20.2 255.255.255.0"
    ]
   },
   {
    "d": "PC4",
    "lines": [
     "ip 192.168.20.4 255.255.255.0"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     "vlan 20",
     "interface range f0/1 , g0/1",
     " switchport mode trunk",
     "interface f0/10",
     " switchport mode access",
     " switchport access vlan 10",
     "spanning-tree vlan 10 root primary        ! sets the priority to 24576",
     "spanning-tree vlan 20 root secondary      ! second choice: 28672"
    ]
   },
   {
    "d": "S2",
    "lines": [
     "vlan 10",
     "vlan 20",
     "interface range f0/1 , g0/1",
     " switchport mode trunk",
     "interface f0/20",
     " switchport mode access",
     " switchport access vlan 20",
     "spanning-tree vlan 20 root primary",
     "spanning-tree vlan 10 root secondary"
    ]
   },
   {
    "d": "S3",
    "lines": [
     "vlan 10",
     "vlan 20",
     "interface range f0/1 - 2",
     " switchport mode trunk",
     "interface f0/10",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/20",
     " switchport mode access",
     " switchport access vlan 20"
    ]
   }
  ],
  "tests": [
   "root S1 10",
   "root S2 20",
   "ping PC1 PC3",
   "ping PC2 PC4"
  ],
  "given": [
   "PC1",
   "PC3",
   "PC2",
   "PC4"
  ],
  "note": "S1 is the root for VLAN 10 and S2 for VLAN 20. Both cables are used, and each is the backup of the other.",
  "try": "Compare \"show spanning-tree\" on S3 for the two VLANs.",
  "viva": [
   "What is PVST?",
   "Per-VLAN spanning tree. Each VLAN has its own tree, so a link blocked for one VLAN can carry another."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "tidy",
  "name": "Tidy and safe ports",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 260
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 260
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 800,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.1 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.2 255.255.255.0"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "interface f0/1",
     " description Principal's office",
     "interface f0/2",
     " description Library",
     "interface range f0/3 - 24",
     " shutdown"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "has S1 FastEthernet0/1\\n description || Port f0/1 has a description",
   "has S1 FastEthernet0/3\\n shutdown || Port f0/3 is off",
   "has S1 FastEthernet0/24\\n shutdown || Port f0/24 is off"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "Describe the ports in use and switch off the rest, so that nobody can plug in without asking.",
  "try": "Type \"show interfaces status\" before and after.",
  "viva": [
   "Why switch off unused ports?",
   "Anyone who plugs into an open port is inside the network. A port that is shut down gives no access."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "l3-switch",
  "name": "A layer 3 switch joins the VLANs",
  "devs": [
   {
    "n": "MLS1",
    "t": "l3switch",
    "x": 500,
    "y": 170
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 400
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 420
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 800,
    "y": 400
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "MLS1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "MLS1",
    "f0/2"
   ],
   [
    "PC3",
    "f0",
    "MLS1",
    "f0/3"
   ]
  ],
  "blocks": [
   {
    "d": "MLS1",
    "lines": [
     "ip routing                                      ! work as a router too",
     "vlan 10",
     "vlan 20",
     "vlan 30",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface f0/3",
     " switchport mode access",
     " switchport access vlan 30",
     "interface vlan 10                               ! the gateway of VLAN 10",
     " ip address 192.168.10.1 255.255.255.0",
     " no shutdown",
     "interface vlan 20",
     " ip address 192.168.20.1 255.255.255.0",
     " no shutdown",
     "interface vlan 30",
     " ip address 192.168.30.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.10 255.255.255.0 192.168.10.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.20.10 255.255.255.0 192.168.20.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.30.10 255.255.255.0 192.168.30.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC1 PC3",
   "route MLS1 192.168.20.0/24 C",
   "vlan MLS1 f0/2 20"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "No router is needed here. MLS1 is a switch that can also route. Each VLAN gets an interface with an address, and that address is the gateway for its PCs.",
  "try": "Type \"show ip route\" on MLS1. Then type \"no ip routing\" and ping again.",
  "viva": [
   "Why is a layer 3 switch better than a router on a stick?",
   "All traffic between VLANs would share the one cable to the router. A layer 3 switch routes inside itself, at the speed of the switch."
  ],
  "group": "Switches and VLANs"
 },
 {
  "id": "static",
  "name": "Static routes between two routers",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 300
   },
   {
    "n": "R1",
    "t": "router",
    "x": 350,
    "y": 300
   },
   {
    "n": "R2",
    "t": "router",
    "x": 650,
    "y": 300
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 900,
    "y": 300
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.0.1 255.255.255.252             ! /30 has room for exactly two routers",
     " no shutdown",
     "ip route 192.168.2.0 255.255.255.0 10.0.0.2      ! to reach 192.168.2.0, ask 10.0.0.2"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.0.2 255.255.255.252",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 10.0.0.1      ! the answer needs a way back"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC2 PC1",
   "route R1 192.168.2.0/24 S"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "Each router knows only the networks on its own ports. Tell it about the far one.",
  "try": "Remove the route on R2 only. Does the ping still arrive? Look at the Packet view.",
  "viva": [
   "What are the three parts of a static route?",
   "The destination network, its mask, and the next router on the way."
  ],
  "group": "Static routing"
 },
 {
  "id": "serial",
  "name": "A serial link and its clock",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 300
   },
   {
    "n": "R1",
    "t": "router",
    "x": 350,
    "y": 300
   },
   {
    "n": "R2",
    "t": "router",
    "x": 650,
    "y": 300
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 900,
    "y": 300
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "s0/0/0",
    "R2",
    "s0/0/0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.0.1 255.255.255.252",
     " clock rate 64000                                ! only on the DCE end",
     " no shutdown",
     "ip route 192.168.2.0 255.255.255.0 10.0.0.2"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.0.2 255.255.255.252",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 10.0.0.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping R1 R2:s0/0/0"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "Old long-distance lines use serial cables. One end, the DCE, must give the clock. Here it is R1.",
  "try": "Type \"no clock rate\" on R1 and look at \"show ip interface brief\".",
  "viva": [
   "What is the difference between DCE and DTE?",
   "The DCE end gives the clock signal, and the DTE end follows it."
  ],
  "group": "Static routing"
 },
 {
  "id": "ppp",
  "name": "PPP on a serial link",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 300
   },
   {
    "n": "R1",
    "t": "router",
    "x": 350,
    "y": 300
   },
   {
    "n": "R2",
    "t": "router",
    "x": 650,
    "y": 300
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 900,
    "y": 300
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "s0/0/0",
    "R2",
    "s0/0/0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.0.1 255.255.255.252",
     " encapsulation ppp",
     " clock rate 128000",
     " no shutdown",
     "ip route 192.168.2.0 255.255.255.0 10.0.0.2"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.0.2 255.255.255.252",
     " encapsulation ppp",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 10.0.0.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "has R1 encapsulation ppp || R1 uses PPP",
   "has R2 encapsulation ppp || R2 uses PPP"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "Both ends must use the same encapsulation. The default is HDLC. PPP works between routers of different makers.",
  "try": "Set PPP on only one side and ping. The line goes down.",
  "viva": [
   "Name two things that PPP can do and Cisco HDLC can't.",
   "It can check a password (PAP or CHAP), and it works with routers from any maker."
  ],
  "group": "Static routing"
 },
 {
  "id": "static-three",
  "name": "Static routes on three routers",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 440
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "ip route 192.168.2.0 255.255.255.0 10.0.12.2     ! everything on the right goes to R2",
     "ip route 192.168.3.0 255.255.255.0 10.0.12.2"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 10.0.12.1     ! left",
     "ip route 192.168.3.0 255.255.255.0 10.0.23.2     ! right"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 10.0.23.1",
     "ip route 192.168.2.0 255.255.255.0 10.0.23.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "ping PC1 PC2",
   "ping PC2 PC3",
   "path PC1 PC3 R1 R2 R3"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "R1 must know both far networks, and R2 in the middle must know both ends.",
  "try": "Type \"tracert 192.168.3.10\" on PC1 and count the routers.",
  "viva": [
   "Why don't people use static routes in big networks?",
   "Every router needs a line for every network, and nothing changes by itself when a link breaks."
  ],
  "group": "Static routing"
 },
 {
  "id": "default",
  "name": "A default route",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 440
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "ip route 0.0.0.0 0.0.0.0 10.0.12.2               ! anything I don't know goes to R2"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 10.0.12.1     ! the middle router must know both sides",
     "ip route 192.168.3.0 255.255.255.0 10.0.23.2"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "ip route 0.0.0.0 0.0.0.0 10.0.23.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "ping PC1 PC2",
   "route R1 0.0.0.0/0 S",
   "route R3 0.0.0.0/0 S"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "R1 has only one way out. One route to 0.0.0.0 covers every network in the world.",
  "try": "Type \"show ip route\" on R1 and find the line marked S*.",
  "viva": [
   "When is a default route used?",
   "When no other route matches. It has the shortest possible match, /0, so any better match wins."
  ],
  "group": "Static routing"
 },
 {
  "id": "floating",
  "name": "A backup route that waits",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 90,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 330,
    "y": 280
   },
   {
    "n": "R2",
    "t": "router",
    "x": 670,
    "y": 280
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 910,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R1",
    "s0/0/0",
    "R2",
    "s0/0/0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.0.1 255.255.255.252",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.1.1 255.255.255.252",
     " clock rate 64000",
     " no shutdown",
     "ip route 192.168.2.0 255.255.255.0 10.0.0.2        ! the main way, distance 1",
     "ip route 192.168.2.0 255.255.255.0 10.0.1.2 10     ! the backup, distance 10"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.0.2 255.255.255.252",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.1.2 255.255.255.252",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 10.0.0.1",
     "ip route 192.168.1.0 255.255.255.0 10.0.1.1 10"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "has R1 ip route 192.168.2.0 255.255.255.0 10.0.1.2 \\d+$ || R1 has a backup route",
   "route R1 192.168.2.0/24 S",
   "ping R1 R2:s0/0/0"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "The fast link is used. The slow serial link has a higher distance, so it waits until the fast one fails. Cut the cable and ping again.",
  "try": "Cut the cable between g0/1 of R1 and R2, then trace again.",
  "viva": [
   "What is administrative distance?",
   "How far a router trusts a source of routes. Lower is better: connected 0, static 1, EIGRP 90, OSPF 110, RIP 120."
  ],
  "group": "Static routing"
 },
 {
  "id": "summary",
  "name": "One route for four networks",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 400,
    "y": 280
   },
   {
    "n": "R2",
    "t": "router",
    "x": 720,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.0.1 255.255.255.252",
     " no shutdown",
     "ip route 172.16.0.0 255.255.252.0 10.0.0.2      ! /22 covers 172.16.0.0 to 172.16.3.255"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/1",
     " ip address 10.0.0.2 255.255.255.252",
     " no shutdown",
     "interface loopback 0                            ! a loopback is always up, good for testing",
     " ip address 172.16.0.1 255.255.255.0",
     "interface loopback 1",
     " ip address 172.16.1.1 255.255.255.0",
     "interface loopback 2",
     " ip address 172.16.2.1 255.255.255.0",
     "interface loopback 3",
     " ip address 172.16.3.1 255.255.255.0",
     "ip route 192.168.1.0 255.255.255.0 10.0.0.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 172.16.0.1",
   "ping PC1 172.16.1.1",
   "ping PC1 172.16.2.1",
   "ping PC1 172.16.3.1",
   "route R1 172.16.0.0/22 S"
  ],
  "given": [
   "PC1"
  ],
  "note": "R2 has four networks, 172.16.0.0 to 172.16.3.0. R1 reaches them all with a single /22 route.",
  "try": "Would a /21 route also work? What would be the risk?",
  "viva": [
   "How do you find the summary of 172.16.0.0 to 172.16.3.0?",
   "Write the third numbers in binary: 00, 01, 10, 11. The first 22 bits are the same, so the summary is 172.16.0.0/22."
  ],
  "group": "Static routing"
 },
 {
  "id": "longest",
  "name": "The longest match wins",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 360,
    "y": 280
   },
   {
    "n": "R2",
    "t": "router",
    "x": 740,
    "y": 130
   },
   {
    "n": "R3",
    "t": "router",
    "x": 740,
    "y": 430
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R1",
    "g0/2",
    "R3",
    "g0/1"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.13.1 255.255.255.252",
     " no shutdown",
     "ip route 172.16.0.0 255.255.0.0 10.0.13.2       ! most of 172.16 is behind R3",
     "ip route 172.16.5.0 255.255.255.0 10.0.12.2     ! but this part is behind R2"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface loopback 0",
     " ip address 172.16.5.9 255.255.255.0",
     "ip route 0.0.0.0 0.0.0.0 10.0.12.1"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/1",
     " ip address 10.0.13.2 255.255.255.252",
     " no shutdown",
     "interface loopback 0",
     " ip address 172.16.9.1 255.255.255.0",
     "ip route 0.0.0.0 0.0.0.0 10.0.13.1"
    ]
   }
  ],
  "tests": [
   "path PC1 172.16.5.9 R1 R2",
   "path PC1 172.16.9.1 R1 R3"
  ],
  "given": [
   "PC1"
  ],
  "note": "R1 has two routes that fit 172.16.5.9. It takes the more exact one, /24, and not /16.",
  "try": "Ping 172.16.9.1 and see that it goes to R3 through the /16 route.",
  "viva": [
   "A packet matches 10.0.0.0/8 and 10.1.0.0/16. Which route is used?",
   "10.1.0.0/16, because more bits match."
  ],
  "group": "Static routing"
 },
 {
  "id": "rip",
  "name": "RIP on three routers",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 440
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2                        ! version 2 sends the masks too",
     " no auto-summary                  ! don't shrink subnets to whole classes",
     " network 192.168.1.0              ! my own networks, written as whole classes",
     " network 10.0.0.0"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2",
     " no auto-summary",
     " network 192.168.2.0",
     " network 10.0.0.0"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2",
     " no auto-summary",
     " network 192.168.3.0",
     " network 10.0.0.0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "ping PC1 PC2",
   "route R1 192.168.3.0/24 R",
   "route R3 192.168.1.0/24 R"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "No more static routes. Each router tells its neighbours what it knows, and the metric is the number of routers on the way.",
  "try": "Type \"show ip route\" on R1. What do the two numbers in [120/2] mean?",
  "viva": [
   "What is the largest hop count in RIP?",
   "15. A network that is 16 hops away counts as unreachable."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "rip-passive",
  "name": "Quiet interfaces and a way out",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 440
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "interface loopback 0                      ! plays the part of the internet",
     " ip address 8.8.8.8 255.255.255.255",
     "ip route 0.0.0.0 0.0.0.0 loopback 0       ! everything unknown goes there",
     "router rip",
     " version 2",
     " no auto-summary",
     " network 192.168.1.0",
     " network 10.0.0.0",
     " passive-interface g0/0                   ! only a PC is there",
     " default-information originate            ! share my default route"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2",
     " no auto-summary",
     " network 192.168.2.0",
     " network 10.0.0.0",
     " passive-interface g0/0"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2",
     " no auto-summary",
     " network 192.168.3.0",
     " network 10.0.0.0",
     " passive-interface g0/0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "ping PC3 8.8.8.8",
   "route R3 0.0.0.0/0 R",
   "has R1 passive-interface GigabitEthernet0/0 || R1 sends no updates to PC1"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "RIP updates make no sense where only PCs listen. R1 also tells everyone that it has a way to the internet.",
  "try": "Type \"show ip route\" on R3. Which line came from R1's default route?",
  "viva": [
   "What does passive-interface do in RIP?",
   "The router still announces that network to others, but sends no updates out of that interface."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "rip-summary",
  "name": "When auto-summary goes wrong",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 172.16.1.10 255.255.255.0 172.16.1.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 172.16.3.10 255.255.255.0 172.16.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 172.16.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2",
     " network 172.16.0.0",
     " network 10.0.0.0",
     " no auto-summary                  ! announce 172.16.1.0/24, not 172.16.0.0/16"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2",
     " network 10.0.0.0",
     " no auto-summary"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 172.16.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "router rip",
     " version 2",
     " network 172.16.0.0",
     " network 10.0.0.0",
     " no auto-summary"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "ping PC3 PC1",
   "route R2 172.16.1.0/24 R",
   "route R2 172.16.3.0/24 R"
  ],
  "given": [
   "PC1",
   "PC3"
  ],
  "note": "Parts of 172.16.0.0 are on both sides. With auto-summary, both routers announce 172.16.0.0/16 and R2 can't tell them apart.",
  "try": "Type \"auto-summary\" on R1 and R3 and ping from PC1 to PC3.",
  "viva": [
   "What is a discontiguous network?",
   "A classful network whose subnets are separated by a different network. Automatic summaries break it."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "ospf",
  "name": "OSPF in one area",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 440
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "router ospf 1                             ! the number matters only on this router",
     " network 192.168.1.0 0.0.0.255 area 0     ! network, wildcard, area",
     " network 10.0.12.0 0.0.0.3 area 0"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 192.168.2.0 0.0.0.255 area 0",
     " network 10.0.12.0 0.0.0.3 area 0",
     " network 10.0.23.0 0.0.0.3 area 0"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 192.168.3.0 0.0.0.255 area 0",
     " network 10.0.23.0 0.0.0.3 area 0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "ping PC2 PC3",
   "route R1 192.168.3.0/24 O",
   "route R3 192.168.1.0/24 O"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "Every router gets a map of the whole area and finds the shortest path with Dijkstra's algorithm.",
  "try": "Type \"show ip ospf neighbor\" on R2. The state should be FULL.",
  "viva": [
   "What is a wildcard mask?",
   "A mask turned round: 0 means this bit must match and 1 means it can be anything. For 255.255.255.0 it is 0.0.0.255."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "ospf-cost",
  "name": "Choose the path with OSPF cost",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 430
   },
   {
    "n": "R1",
    "t": "router",
    "x": 260,
    "y": 260
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 90
   },
   {
    "n": "R3",
    "t": "router",
    "x": 740,
    "y": 260
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 900,
    "y": 430
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R1",
    "s0/0/0",
    "R3",
    "s0/0/0"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.13.1 255.255.255.252",
     " clock rate 64000",
     " no shutdown",
     "router ospf 1",
     " network 192.168.1.0 0.0.0.255 area 0",
     " network 10.0.0.0 0.0.255.255 area 0      ! one line can cover several links"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 10.0.0.0 0.0.255.255 area 0"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.13.2 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 192.168.3.0 0.0.0.255 area 0",
     " network 10.0.0.0 0.0.255.255 area 0"
    ]
   }
  ],
  "tests": [
   "path PC1 PC3 R1 R2 R3",
   "path PC3 PC1 R3 R2 R1",
   "ping R1 R3:s0/0/0"
  ],
  "given": [
   "PC1",
   "PC3"
  ],
  "note": "The direct serial link from R1 to R3 is slow. OSPF takes the longer but faster way through R2. Then change the cost and watch the path move.",
  "try": "Type \"ip ospf cost 1\" on s0/0/0 of R1 and trace again.",
  "viva": [
   "How does OSPF work out the cost of a link?",
   "100 Mbit/s divided by the bandwidth of the link, and at least 1. A serial link of 1544 kbit/s costs 64."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "ospf-dr",
  "name": "Router ID and the designated router",
  "devs": [
   {
    "n": "R1",
    "t": "router",
    "x": 200,
    "y": 160
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 90
   },
   {
    "n": "R3",
    "t": "router",
    "x": 800,
    "y": 160
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 320
   }
  ],
  "cables": [
   [
    "R1",
    "g0/0",
    "S1",
    "f0/1"
   ],
   [
    "R2",
    "g0/0",
    "S1",
    "f0/2"
   ],
   [
    "R3",
    "g0/0",
    "S1",
    "f0/3"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 10.0.0.1 255.255.255.0",
     " no shutdown",
     "interface loopback 0",
     " ip address 1.1.1.1 255.255.255.255",
     "router ospf 1",
     " router-id 1.1.1.1                        ! an easy name for this router",
     " network 10.0.0.0 0.0.0.255 area 0",
     " network 1.1.1.1 0.0.0.0 area 0           ! wildcard 0.0.0.0 means exactly this address"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 10.0.0.2 255.255.255.0",
     " no shutdown",
     "interface loopback 0",
     " ip address 2.2.2.2 255.255.255.255",
     "router ospf 1",
     " router-id 2.2.2.2",
     " network 10.0.0.0 0.0.0.255 area 0",
     " network 2.2.2.2 0.0.0.0 area 0"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 10.0.0.3 255.255.255.0",
     " no shutdown",
     "interface loopback 0",
     " ip address 3.3.3.3 255.255.255.255",
     "router ospf 1",
     " router-id 3.3.3.3                        ! the highest ID becomes the DR",
     " network 10.0.0.0 0.0.0.255 area 0",
     " network 3.3.3.3 0.0.0.0 area 0"
    ]
   }
  ],
  "tests": [
   "ping R1 3.3.3.3",
   "ping R2 1.1.1.1",
   "route R1 3.3.3.3/32 O",
   "has R3 router-id 3.3.3.3 || R3 has the router ID 3.3.3.3"
  ],
  "given": [],
  "note": "Three routers share one switch. One of them becomes the designated router, so that not everybody has to talk to everybody.",
  "try": "Type \"show ip ospf neighbor\" on R1 and find the DR and the BDR.",
  "viva": [
   "How is the router ID chosen?",
   "First the router-id command, then the highest loopback address, then the highest address on any other interface."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "ospf-areas",
  "name": "OSPF with three areas",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 70,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 170,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 390,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 610,
    "y": 220
   },
   {
    "n": "R4",
    "t": "router",
    "x": 830,
    "y": 220
   },
   {
    "n": "PC4",
    "t": "pc",
    "x": 930,
    "y": 420
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/2"
   ],
   [
    "R3",
    "g0/1",
    "R4",
    "g0/1"
   ],
   [
    "R4",
    "g0/0",
    "PC4",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC4",
    "lines": [
     "ip 192.168.4.10 255.255.255.0 192.168.4.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 192.168.1.0 0.0.0.255 area 1",
     " network 10.0.12.0 0.0.0.3 area 1"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 10.0.12.0 0.0.0.3 area 1         ! this side is area 1",
     " network 10.0.23.0 0.0.0.3 area 0         ! this side is the backbone"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/1",
     " ip address 10.0.34.1 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 10.0.23.0 0.0.0.3 area 0",
     " network 10.0.34.0 0.0.0.3 area 2"
    ]
   },
   {
    "d": "R4",
    "lines": [
     "interface g0/0",
     " ip address 192.168.4.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.34.2 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 10.0.34.0 0.0.0.3 area 2",
     " network 192.168.4.0 0.0.0.255 area 2"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC4",
   "route R1 192.168.4.0/24 O",
   "path PC1 PC4 R1 R2 R3 R4"
  ],
  "given": [
   "PC1",
   "PC4"
  ],
  "note": "Big networks are divided into areas. All of them must touch area 0, the backbone. R2 and R3 stand on the border.",
  "try": "Look for \"O IA\" in \"show ip route\" on R1.",
  "viva": [
   "What is an area border router?",
   "A router with interfaces in area 0 and in another area. It passes summaries between them."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "ospf-default",
  "name": "OSPF and the way to the internet",
  "devs": [
   {
    "n": "ISP",
    "t": "router",
    "x": 120,
    "y": 90
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 430
   },
   {
    "n": "R1",
    "t": "router",
    "x": 260,
    "y": 260
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 90
   },
   {
    "n": "R3",
    "t": "router",
    "x": 740,
    "y": 260
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 900,
    "y": 430
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "ISP",
    "g0/0",
    "R1",
    "g0/2"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/0",
     " ip address 203.0.113.1 255.255.255.252",
     " no shutdown",
     "interface loopback 0",
     " ip address 8.8.8.8 255.255.255.255",
     "ip route 192.168.0.0 255.255.0.0 203.0.113.2"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 203.0.113.2 255.255.255.252",
     " no shutdown",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1      ! the provider knows the rest of the world",
     "router ospf 1",
     " network 192.168.1.0 0.0.0.255 area 0",
     " network 10.0.0.0 0.0.255.255 area 0",
     " default-information originate            ! share it with the others"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 10.0.0.0 0.0.255.255 area 0"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 192.168.3.0 0.0.0.255 area 0",
     " network 10.0.0.0 0.0.255.255 area 0"
    ]
   }
  ],
  "tests": [
   "ping PC3 8.8.8.8",
   "ping PC1 PC3",
   "route R3 0.0.0.0/0 O"
  ],
  "given": [
   "PC1",
   "PC3",
   "ISP"
  ],
  "note": "R1 is connected to the provider. It passes its default route to all the others through OSPF.",
  "try": "Look for \"O*E2\" on R3.",
  "viva": [
   "What does default-information originate do?",
   "It tells the other OSPF routers about this router's default route, so that they send unknown traffic to it."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "eigrp",
  "name": "EIGRP on three routers",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 440
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "router eigrp 100                  ! the autonomous system number, the same on all",
     " network 192.168.1.0",
     " network 10.0.12.0 0.0.0.3        ! a wildcard makes it exact"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "router eigrp 100",
     " network 192.168.2.0",
     " network 10.0.0.0"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "router eigrp 100",
     " network 192.168.3.0",
     " network 10.0.0.0"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "ping PC1 PC2",
   "route R1 192.168.3.0/24 D",
   "route R3 192.168.1.0/24 D"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "EIGRP looks at bandwidth and delay, not at hops. The number after \"router eigrp\" must be the same everywhere.",
  "try": "Change the number on R3 to 200. Do R2 and R3 still talk?",
  "viva": [
   "What kind of protocol is EIGRP?",
   "An advanced distance-vector protocol. It learns routes from neighbours, but keeps backup routes ready and changes over quickly."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "redistribute",
  "name": "Bring a static route into OSPF",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 80,
    "y": 420
   },
   {
    "n": "R1",
    "t": "router",
    "x": 230,
    "y": 220
   },
   {
    "n": "R2",
    "t": "router",
    "x": 500,
    "y": 220
   },
   {
    "n": "R3",
    "t": "router",
    "x": 770,
    "y": 220
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 920,
    "y": 420
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 440
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/2",
    "R3",
    "g0/1"
   ],
   [
    "R3",
    "g0/0",
    "PC3",
    "f0"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.3.10 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.1 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 192.168.1.0 0.0.0.255 area 0",
     " network 10.0.12.0 0.0.0.3 area 0"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.12.2 255.255.255.252",
     " no shutdown",
     "interface g0/2",
     " ip address 10.0.23.1 255.255.255.252",
     " no shutdown",
     "ip route 192.168.3.0 255.255.255.0 10.0.23.2      ! R3 doesn't speak OSPF",
     "router ospf 1",
     " network 192.168.2.0 0.0.0.255 area 0",
     " network 10.0.12.0 0.0.0.3 area 0",
     " redistribute static subnets                      ! tell OSPF about it"
    ]
   },
   {
    "d": "R3",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.23.2 255.255.255.252",
     " no shutdown",
     "ip route 0.0.0.0 0.0.0.0 10.0.23.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC3",
   "route R1 192.168.3.0/24 O",
   "ping PC1 PC2"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3"
  ],
  "note": "R2 reaches the old building with a static route, because R3 has no OSPF. R2 shares that route with R1.",
  "try": "Remove \"redistribute static subnets\" and look at R1's table.",
  "viva": [
   "What is redistribution?",
   "Passing routes learned in one way, such as static routes, on to a routing protocol."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "ospf-l3",
  "name": "OSPF between a layer 3 switch and a router",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 170
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 120,
    "y": 400
   },
   {
    "n": "MLS1",
    "t": "l3switch",
    "x": 380,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 640,
    "y": 280
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 880,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "MLS1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "MLS1",
    "f0/2"
   ],
   [
    "MLS1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "MLS1",
    "lines": [
     "ip routing",
     "vlan 10",
     "vlan 20",
     "vlan 99",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode access",
     " switchport access vlan 99                      ! the way to the router",
     "interface vlan 10",
     " ip address 192.168.10.1 255.255.255.0",
     " no shutdown",
     "interface vlan 20",
     " ip address 192.168.20.1 255.255.255.0",
     " no shutdown",
     "interface vlan 99",
     " ip address 172.16.99.1 255.255.255.252",
     " no shutdown",
     "router ospf 1",
     " network 192.168.10.0 0.0.0.255 area 0",
     " network 192.168.20.0 0.0.0.255 area 0",
     " network 172.16.99.0 0.0.0.3 area 0"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 172.16.99.2 255.255.255.252",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.0.1 255.255.255.0",
     " no shutdown",
     "router ospf 1",
     " network 172.16.99.0 0.0.0.3 area 0",
     " network 10.0.0.0 0.0.0.255 area 0"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.10 255.255.255.0 192.168.10.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.20.10 255.255.255.0 192.168.20.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 10.0.0.10 255.255.255.0 10.0.0.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping PC1 SRV",
   "web PC2 SRV",
   "route R1 192.168.10.0/24 O",
   "route MLS1 10.0.0.0/24 O"
  ],
  "given": [
   "PC1",
   "PC2",
   "SRV"
  ],
  "note": "The building has a layer 3 switch, and R1 leads to the server. The two share a small network in VLAN 99 and tell each other their routes with OSPF.",
  "try": "Type \"show ip ospf neighbor\" on MLS1.",
  "viva": [
   "Why do the switch and the router need a VLAN of their own?",
   "They need a common network to become neighbours. VLAN 99 is used only for that, so no PC is in it."
  ],
  "group": "Routing protocols"
 },
 {
  "id": "dhcp",
  "name": "Addresses by themselves",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 160,
    "y": 430
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 460
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 270
   },
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 90
   }
  ],
  "cables": [
   [
    "R1",
    "g0/0",
    "S1",
    "g0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "ip dhcp excluded-address 192.168.1.1 192.168.1.9    ! keep these for routers and printers",
     "ip dhcp pool LAN                                     ! a name of your choice",
     " network 192.168.1.0 255.255.255.0                   ! give addresses from here",
     " default-router 192.168.1.1                          ! the gateway for the PCs",
     " dns-server 8.8.8.8"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.1.0/24",
   "dhcp PC2 192.168.1.0/24",
   "ping PC1 PC2",
   "ping PC1 R1",
   "has R1 excluded-address 192.168.1.1 || The router's own address is never given out"
  ],
  "given": [],
  "note": "R1 gives out addresses. Type \"ip dhcp\" on a PC and follow the four steps: discover, offer, request, ack.",
  "try": "Type \"show ip dhcp binding\" on R1.",
  "viva": [
   "What are the four DHCP messages?",
   "Discover, Offer, Request and Acknowledge. The first letters spell DORA."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "dhcp-relay",
  "name": "One DHCP server for two networks",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 400,
    "y": 260
   },
   {
    "n": "R2",
    "t": "router",
    "x": 720,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip helper-address 10.0.0.2                  ! send DHCP requests to R2",
     " no shutdown",
     "interface g0/1",
     " ip address 10.0.0.1 255.255.255.252",
     " no shutdown"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/1",
     " ip address 10.0.0.2 255.255.255.252",
     " no shutdown",
     "ip dhcp excluded-address 192.168.1.1",
     "ip dhcp pool OFFICE",
     " network 192.168.1.0 255.255.255.0           ! not R2's own network",
     " default-router 192.168.1.1",
     "ip route 192.168.1.0 255.255.255.0 10.0.0.1  ! the answer needs a way back"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.1.0/24",
   "ping PC1 R2"
  ],
  "given": [],
  "note": "A broadcast stops at a router. The helper address makes R1 pass the request on to R2.",
  "try": "Remove the helper address and type \"ip dhcp\" on PC1. It gets an address that starts with 169.254.",
  "viva": [
   "Why is a helper address needed?",
   "DHCP starts with a broadcast, and routers don't pass broadcasts on. The helper turns it into a packet for the server."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "dhcp-vlans",
  "name": "DHCP for two VLANs",
  "devs": [
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 90
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 290
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 440
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 800,
    "y": 440
   }
  ],
  "cables": [
   [
    "R1",
    "g0/0",
    "S1",
    "g0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ]
  ],
  "blocks": [
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     "vlan 20",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode trunk"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " no shutdown",
     "interface g0/0.10",
     " encapsulation dot1Q 10",
     " ip address 192.168.10.1 255.255.255.0",
     "interface g0/0.20",
     " encapsulation dot1Q 20",
     " ip address 192.168.20.1 255.255.255.0",
     "ip dhcp excluded-address 192.168.10.1",
     "ip dhcp excluded-address 192.168.20.1",
     "ip dhcp pool VLAN10",
     " network 192.168.10.0 255.255.255.0",
     " default-router 192.168.10.1",
     "ip dhcp pool VLAN20",
     " network 192.168.20.0 255.255.255.0",
     " default-router 192.168.20.1"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.10.0/24",
   "dhcp PC2 192.168.20.0/24",
   "ping PC1 PC2"
  ],
  "given": [],
  "note": "One router, two VLANs, two pools. The router picks the pool from the subinterface where the request arrived.",
  "try": "Which address does PC2 get if you move it to VLAN 10?",
  "viva": [
   "How does the router know which pool to use?",
   "It looks for the pool whose network contains the address of the interface that received the request."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "dns-web",
  "name": "A name and a web page",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 430,
    "y": 260
   },
   {
    "n": "S2",
    "t": "switch",
    "x": 660,
    "y": 260
   },
   {
    "n": "DNS",
    "t": "server",
    "x": 880,
    "y": 130
   },
   {
    "n": "WEB",
    "t": "server",
    "x": 880,
    "y": 400
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "S2",
    "g0/1"
   ],
   [
    "S2",
    "f0/1",
    "DNS",
    "f0"
   ],
   [
    "S2",
    "f0/2",
    "WEB",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1",
     "dns 192.168.2.53                       ! who to ask for names"
    ]
   },
   {
    "d": "DNS",
    "lines": [
     "ip 192.168.2.53 255.255.255.0 192.168.2.1",
     "service dns on",
     "record www.college.in 192.168.2.80     ! the name and its address"
    ]
   },
   {
    "d": "WEB",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1",
     "service http on"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown"
    ]
   }
  ],
  "tests": [
   "dns PC1 www.college.in",
   "web PC1 WEB",
   "ping PC1 WEB"
  ],
  "given": [
   "R1"
  ],
  "note": "PC1 opens www.college.in. First it asks the DNS server for the address, then it opens a TCP connection. Type \"web www.college.in\".",
  "try": "Type \"nslookup www.college.in\", then ask for a name that doesn't exist.",
  "viva": [
   "Why does DNS usually use UDP?",
   "A question and an answer fit in one packet each. Setting up a TCP connection first would only take longer."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "nat-static",
  "name": "Static NAT: one to one",
  "devs": [
   {
    "n": "SRV",
    "t": "server",
    "x": 100,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 370,
    "y": 260
   },
   {
    "n": "ISP",
    "t": "router",
    "x": 640,
    "y": 260
   },
   {
    "n": "PC9",
    "t": "pc",
    "x": 900,
    "y": 260
   }
  ],
  "cables": [
   [
    "SRV",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ISP",
    "g0/1"
   ],
   [
    "ISP",
    "g0/0",
    "PC9",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC9",
    "lines": [
     "ip 198.51.100.10 255.255.255.0 198.51.100.1"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/0",
     " ip address 198.51.100.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip nat inside                                       ! private side",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.2 255.255.255.0",
     " ip nat outside                                      ! public side",
     " no shutdown",
     "ip nat inside source static 192.168.1.10 203.0.113.10",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "ping SRV PC9",
   "web PC9 203.0.113.10",
   "nat R1 SRV",
   "noping PC9 192.168.1.10"
  ],
  "given": [
   "SRV",
   "PC9",
   "ISP"
  ],
  "note": "The server has a private address. Outside, everyone knows it as 203.0.113.10. Watch the address change at R1.",
  "try": "Type \"show ip nat translations\" on R1.",
  "viva": [
   "When do you use static NAT?",
   "When a device inside must always be reachable from outside at the same public address, such as a web server."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "nat-pool",
  "name": "Dynamic NAT with a pool",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 90,
    "y": 110
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 90,
    "y": 290
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 90,
    "y": 470
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 280,
    "y": 290
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 290
   },
   {
    "n": "ISP",
    "t": "router",
    "x": 700,
    "y": 290
   },
   {
    "n": "PC9",
    "t": "pc",
    "x": 910,
    "y": 290
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ISP",
    "g0/1"
   ],
   [
    "ISP",
    "g0/0",
    "PC9",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.11 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.12 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.1.13 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC9",
    "lines": [
     "ip 198.51.100.10 255.255.255.0 198.51.100.1"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/0",
     " ip address 198.51.100.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip nat inside",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.2 255.255.255.0",
     " ip nat outside",
     " no shutdown",
     "access-list 1 permit 192.168.1.0 0.0.0.255                          ! who may be translated",
     "ip nat pool PUBLIC 203.0.113.20 203.0.113.21 netmask 255.255.255.0  ! two addresses",
     "ip nat inside source list 1 pool PUBLIC",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC9",
   "ping PC2 PC9",
   "nat R1 PC1",
   "has R1 ip nat pool || R1 has a pool of public addresses"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3",
   "PC9",
   "ISP"
  ],
  "note": "Three PCs share two public addresses. The first two get one each. The third has to wait.",
  "try": "Ping PC9 from all three PCs. What happens to the third? Then type \"clear ip nat translation *\".",
  "viva": [
   "What is the weak point of dynamic NAT without overload?",
   "Only as many devices can go out at the same time as there are public addresses."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "pat",
  "name": "PAT: everyone behind one address",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 90,
    "y": 110
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 90,
    "y": 290
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 90,
    "y": 470
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 280,
    "y": 290
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 290
   },
   {
    "n": "ISP",
    "t": "router",
    "x": 700,
    "y": 290
   },
   {
    "n": "PC9",
    "t": "pc",
    "x": 910,
    "y": 290
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "PC3",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ISP",
    "g0/1"
   ],
   [
    "ISP",
    "g0/0",
    "PC9",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.11 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.12 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC3",
    "lines": [
     "ip 192.168.1.13 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC9",
    "lines": [
     "ip 198.51.100.10 255.255.255.0 198.51.100.1"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/0",
     " ip address 198.51.100.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip nat inside",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.2 255.255.255.0",
     " ip nat outside",
     " no shutdown",
     "access-list 1 permit 192.168.1.0 0.0.0.255",
     "ip nat inside source list 1 interface g0/1 overload     ! use the address of g0/1 for all",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC9",
   "ping PC2 PC9",
   "ping PC3 PC9",
   "nat R1 PC1",
   "has R1 overload || R1 shares one address"
  ],
  "given": [
   "PC1",
   "PC2",
   "PC3",
   "PC9",
   "ISP"
  ],
  "note": "This is what your router at home does. All PCs share one public address, and the port number tells them apart.",
  "try": "Open web pages from two PCs and compare the ports in \"show ip nat translations\".",
  "viva": [
   "What does the word overload do?",
   "It lets many devices share one public address by giving each connection its own port number."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "port-forward",
  "name": "Open one door to a server",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 90,
    "y": 140
   },
   {
    "n": "WEB",
    "t": "server",
    "x": 90,
    "y": 420
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 280,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 280
   },
   {
    "n": "ISP",
    "t": "router",
    "x": 700,
    "y": 280
   },
   {
    "n": "PC9",
    "t": "pc",
    "x": 910,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "WEB",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ISP",
    "g0/1"
   ],
   [
    "ISP",
    "g0/0",
    "PC9",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.11 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "WEB",
    "lines": [
     "ip 192.168.1.80 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC9",
    "lines": [
     "ip 198.51.100.10 255.255.255.0 198.51.100.1"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/0",
     " ip address 198.51.100.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip nat inside",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.2 255.255.255.0",
     " ip nat outside",
     " no shutdown",
     "access-list 1 permit 192.168.1.0 0.0.0.255",
     "ip nat inside source list 1 interface g0/1 overload",
     "ip nat inside source static tcp 192.168.1.80 80 203.0.113.2 80    ! inside port 80, outside port 80",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "web PC9 203.0.113.2",
   "ping PC1 PC9",
   "notcp PC9 203.0.113.2 443"
  ],
  "given": [
   "PC1",
   "WEB",
   "PC9",
   "ISP"
  ],
  "note": "There is one public address for everybody. Port 80 of it leads to the web server inside.",
  "try": "From PC9, type \"connect 203.0.113.2 443\". Why is there no answer from the server?",
  "viva": [
   "What is port forwarding?",
   "Static NAT for a single port. Traffic to one port of the public address is sent to a chosen device inside."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "dhcp-server",
  "name": "A server gives out the addresses",
  "devs": [
   {
    "n": "SRV",
    "t": "server",
    "x": 160,
    "y": 180
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 160,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 400,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 640,
    "y": 280
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 880,
    "y": 280
   }
  ],
  "cables": [
   [
    "SRV",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.1.5 255.255.255.0 192.168.1.1",
     "service dhcp 192.168.1.100 255.255.255.0 192.168.1.1     ! first address, mask, gateway",
     "service dhcp 192.168.2.100 255.255.255.0 192.168.2.1     ! for the network behind R1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " ip helper-address 192.168.1.5                           ! pass the requests on to the server",
     " no shutdown"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.1.0/24",
   "dhcp PC2 192.168.2.0/24",
   "ping PC1 PC2",
   "ping PC2 SRV"
  ],
  "given": [],
  "note": "In many colleges a server does DHCP, not the router. PC1 is next to the server. PC2 is behind R1, which passes its request on.",
  "try": "Type \"service dhcp off\" on SRV and ask for an address again.",
  "viva": [
   "What does a DHCP server need to know for each network?",
   "The first free address, the subnet mask, the gateway, and usually the DNS server."
  ],
  "group": "Addresses, names and NAT"
 },
 {
  "id": "acl-standard",
  "name": "A standard access list",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 130
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 100,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 330,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 570,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 880,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.11 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.12 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " ip access-group 1 out                    ! check what leaves towards the server",
     " no shutdown",
     "access-list 1 deny host 192.168.1.12      ! stop PC2",
     "access-list 1 permit any                  ! let all others pass"
    ]
   }
  ],
  "tests": [
   "ping PC1 SRV",
   "noping PC2 SRV",
   "ping PC2 PC1"
  ],
  "given": [
   "PC1",
   "PC2",
   "SRV"
  ],
  "note": "PC2 must not reach the server network. A standard list looks only at the sender, so it goes close to the destination.",
  "try": "Remove the line \"permit any\" and test PC1 again.",
  "viva": [
   "Where should a standard access list be placed?",
   "Close to the destination. It checks only the source, so near the source it would block too much."
  ],
  "group": "Access lists"
 },
 {
  "id": "acl-extended",
  "name": "Web yes, ping no",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 130
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 100,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 330,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 570,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 880,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.11 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.12 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip access-group 100 in                                          ! close to the source",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "access-list 100 permit tcp 192.168.1.0 0.0.0.255 host 192.168.2.80 eq 80",
     "access-list 100 deny ip any any                                  ! this line is there anyway, but now it is counted"
    ]
   }
  ],
  "tests": [
   "web PC1 SRV",
   "web PC2 SRV",
   "noping PC1 SRV",
   "notcp PC1 SRV 443"
  ],
  "given": [
   "PC1",
   "PC2",
   "SRV"
  ],
  "note": "An extended list can look at the protocol and the port. Everyone may open the web page, but nothing else.",
  "try": "Type \"show access-lists\" and see which line matched.",
  "viva": [
   "What can an extended access list check that a standard one can't?",
   "The destination, the protocol and the port numbers."
  ],
  "group": "Access lists"
 },
 {
  "id": "acl-named",
  "name": "A named list that blocks ping",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 130
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 100,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 330,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 570,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 880,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.11 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.12 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1",
     "service telnet on"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip access-group NOPING in",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "ip access-list extended NOPING            ! a list with a name",
     " deny icmp any any echo                   ! stop ping requests",
     " permit ip any any                        ! everything else may pass"
    ]
   }
  ],
  "tests": [
   "noping PC1 SRV",
   "web PC1 SRV",
   "tcp PC1 SRV 23"
  ],
  "given": [
   "PC1",
   "PC2",
   "SRV"
  ],
  "note": "Names are easier to remember than numbers, and single lines can be added or removed.",
  "try": "In the list, type \"no 10\" and ping again.",
  "viva": [
   "What is the hidden last line of every access list?",
   "\"deny any\". Anything that no line has permitted is thrown away."
  ],
  "group": "Access lists"
 },
 {
  "id": "acl-oneway",
  "name": "Out yes, in no",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 400,
    "y": 260
   },
   {
    "n": "ISP",
    "t": "router",
    "x": 660,
    "y": 260
   },
   {
    "n": "WEB",
    "t": "server",
    "x": 900,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ISP",
    "g0/1"
   ],
   [
    "ISP",
    "g0/0",
    "WEB",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "WEB",
    "lines": [
     "ip 198.51.100.80 255.255.255.0 198.51.100.1"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/0",
     " ip address 198.51.100.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.252",
     " no shutdown",
     "ip route 192.168.1.0 255.255.255.0 203.0.113.2"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.2 255.255.255.252",
     " ip access-group OUTSIDE in",
     " no shutdown",
     "ip access-list extended OUTSIDE",
     " permit tcp any any established           ! only answers to what we started",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "web PC1 WEB",
   "notcp WEB PC1 23",
   "noping WEB PC1"
  ],
  "given": [
   "PC1",
   "WEB",
   "ISP"
  ],
  "note": "PC1 may open pages outside, but nobody outside may start a connection to the inside.",
  "try": "Remove the word \"established\" and see that PC1 can't open the page any more, or that everybody can come in.",
  "viva": [
   "What does \"established\" match?",
   "TCP segments with ACK or RST set. These are answers, never the first step of a new connection."
  ],
  "group": "Access lists"
 },
 {
  "id": "acl-vlans",
  "name": "Keep students away from the staff VLAN",
  "devs": [
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 80
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 270
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 160,
    "y": 430
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 500,
    "y": 470
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 840,
    "y": 430
   }
  ],
  "cables": [
   [
    "R1",
    "g0/0",
    "S1",
    "g0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/11"
   ],
   [
    "SRV",
    "f0",
    "S1",
    "f0/21"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.10 255.255.255.0 192.168.10.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.20.10 255.255.255.0 192.168.20.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.30.10 255.255.255.0 192.168.30.1"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     " name STAFF",
     "vlan 20",
     " name STUDENTS",
     "vlan 30",
     " name SERVERS",
     "interface range f0/1 - 10",
     " switchport mode access",
     " switchport access vlan 10",
     "interface range f0/11 - 20",
     " switchport mode access",
     " switchport access vlan 20",
     "interface range f0/21 - 24",
     " switchport mode access",
     " switchport access vlan 30",
     "interface g0/1",
     " switchport mode trunk"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " no shutdown",
     "interface g0/0.10",
     " encapsulation dot1Q 10",
     " ip address 192.168.10.1 255.255.255.0",
     "interface g0/0.20",
     " encapsulation dot1Q 20",
     " ip address 192.168.20.1 255.255.255.0",
     " ip access-group STUDENTS in                                   ! where students enter the router",
     "interface g0/0.30",
     " encapsulation dot1Q 30",
     " ip address 192.168.30.1 255.255.255.0",
     "ip access-list extended STUDENTS",
     " deny ip 192.168.20.0 0.0.0.255 192.168.10.0 0.0.0.255         ! not to the staff",
     " permit ip any any"
    ]
   }
  ],
  "tests": [
   "web PC1 SRV",
   "web PC2 SRV",
   "noping PC2 PC1",
   "ping PC2 SRV"
  ],
  "given": [
   "PC1",
   "PC2",
   "SRV"
  ],
  "note": "Both VLANs may use the server, but students may not reach the staff.",
  "try": "May staff ping the students? Test it and explain the result.",
  "viva": [
   "Why can the staff not ping students either, although no line says so?",
   "The ping gets there, but the reply comes from a student to the staff network, and the list stops it."
  ],
  "group": "Access lists"
 },
 {
  "id": "ipv6",
  "name": "IPv6 on one router",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 140,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 280
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 860,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ipv6 2001:db8:1::10/64 2001:db8:1::1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ipv6 2001:db8:2::10/64 2001:db8:2::1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "ipv6 unicast-routing                      ! off by default",
     "interface g0/0",
     " ipv6 address 2001:db8:1::1/64            ! no mask, only the length",
     " no shutdown",
     "interface g0/1",
     " ipv6 address 2001:db8:2::1/64",
     " no shutdown"
    ]
   }
  ],
  "tests": [
   "ping6 PC1 PC2",
   "ping6 PC2 PC1"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "The same idea as before, with longer addresses. \"ipv6 unicast-routing\" is needed, or the router won't pass packets on.",
  "try": "Type \"show ipv6 interface brief\". Every interface also has an address that starts with FE80.",
  "viva": [
   "How long is an IPv6 address?",
   "128 bits, written as eight groups of four hex digits. IPv4 has 32 bits."
  ],
  "group": "IPv6"
 },
 {
  "id": "ipv6-static",
  "name": "IPv6 static routes",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 100,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 350,
    "y": 280
   },
   {
    "n": "R2",
    "t": "router",
    "x": 650,
    "y": 280
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 900,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/0",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ipv6 2001:db8:1::10/64 2001:db8:1::1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ipv6 2001:db8:2::10/64 2001:db8:2::1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "ipv6 unicast-routing",
     "interface g0/0",
     " ipv6 address 2001:db8:1::1/64",
     " no shutdown",
     "interface g0/1",
     " ipv6 address 2001:db8:12::1/64",
     " no shutdown",
     "ipv6 route 2001:db8:2::/64 2001:db8:12::2"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "ipv6 unicast-routing",
     "interface g0/0",
     " ipv6 address 2001:db8:2::1/64",
     " no shutdown",
     "interface g0/1",
     " ipv6 address 2001:db8:12::2/64",
     " no shutdown",
     "ipv6 route 2001:db8:1::/64 2001:db8:12::1"
    ]
   }
  ],
  "tests": [
   "ping6 PC1 PC2",
   "ping6 PC2 PC1"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "Two routers and a route on each. Neighbours are found with Neighbor Discovery, because IPv6 has no ARP.",
  "try": "Replace the route on R1 by a default route, ::/0.",
  "viva": [
   "What replaces ARP in IPv6?",
   "Neighbor Discovery. It uses ICMPv6 messages sent to a multicast address, not a broadcast."
  ],
  "group": "IPv6"
 },
 {
  "id": "dual-stack",
  "name": "IPv4 and IPv6 together",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 140,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 280
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 860,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "PC2",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1",
     "ipv6 2001:db8:1::10/64 2001:db8:1::1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.2.10 255.255.255.0 192.168.2.1",
     "ipv6 2001:db8:2::10/64 2001:db8:2::1"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "ipv6 unicast-routing",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ipv6 address 2001:db8:1::1/64",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " ipv6 address 2001:db8:2::1/64",
     " no shutdown"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC2",
   "ping6 PC1 PC2"
  ],
  "given": [
   "PC1",
   "PC2"
  ],
  "note": "Every device has both addresses. The two protocols share the cables but don't know about each other.",
  "try": "Shut down IPv6 routing on R1. Does IPv4 still work?",
  "viva": [
   "What is dual stack?",
   "Running IPv4 and IPv6 side by side on the same devices, so that both kinds of network can be reached."
  ],
  "group": "IPv6"
 },
 {
  "id": "wifi-first",
  "name": "Your first wireless network",
  "devs": [
   {
    "n": "AP1",
    "t": "ap",
    "x": 500,
    "y": 200
   },
   {
    "n": "Laptop1",
    "t": "laptop",
    "x": 330,
    "y": 340
   },
   {
    "n": "Phone1",
    "t": "phone",
    "x": 670,
    "y": 340
   }
  ],
  "cables": [],
  "blocks": [
   {
    "d": "AP1",
    "lines": [
     "dot11 ssid CAMPUS                  ! the name of the network",
     " authentication open               ! anyone may ask to join",
     " guest-mode                        ! send the name, so that devices see it",
     "interface dot11radio 0             ! the 2.4 GHz radio",
     " ssid CAMPUS                       ! send this network",
     " channel 6",
     " no shutdown                       ! the radio is off until you type this"
    ]
   },
   {
    "d": "Laptop1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0",
     "wifi join CAMPUS"
    ]
   },
   {
    "d": "Phone1",
    "lines": [
     "ip 192.168.1.11 255.255.255.0",
     "wifi join CAMPUS"
    ]
   }
  ],
  "tests": [
   "wifi Laptop1 AP1",
   "wifi Phone1 AP1",
   "ping Laptop1 Phone1"
  ],
  "given": [
   "Laptop1",
   "Phone1"
  ],
  "note": "One access point, a laptop and a phone. The access point sends the name CAMPUS, and both devices join it. There is no password yet.",
  "try": "Drag Laptop1 out of the shaded circle and ping again. Then type \"wifi\" on it to see the signal.",
  "viva": [
   "What is an SSID?",
   "The name of a wireless network. The access point sends it several times a second in a beacon frame, so that devices can find it."
  ],
  "group": "Wi-Fi"
 },
 {
  "id": "wifi-wpa2",
  "name": "A password for the Wi-Fi: WPA2",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 160,
    "y": 330
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 340,
    "y": 200
   },
   {
    "n": "AP1",
    "t": "ap",
    "x": 610,
    "y": 170
   },
   {
    "n": "Laptop1",
    "t": "laptop",
    "x": 760,
    "y": 330
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "AP1",
    "g0",
    "S1",
    "g0/1"
   ]
  ],
  "blocks": [
   {
    "d": "AP1",
    "lines": [
     "dot11 ssid STAFF",
     " authentication open",
     " authentication key-management wpa version 2    ! WPA2",
     " wpa-psk ascii 0 chalk2026board                 ! 8 to 63 characters",
     " guest-mode",
     "interface dot11radio 0",
     " encryption mode ciphers aes-ccm                ! AES, the method of WPA2",
     " ssid STAFF",
     " channel 1",
     " no shutdown",
     "interface bvi 1                                 ! the access point's own address",
     " ip address 192.168.1.2 255.255.255.0"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0"
    ]
   },
   {
    "d": "Laptop1",
    "lines": [
     "ip 192.168.1.20 255.255.255.0",
     "wifi join STAFF chalk2026board"
    ]
   }
  ],
  "tests": [
   "wifi Laptop1 AP1",
   "ping PC1 Laptop1",
   "ping Laptop1 AP1",
   "has AP1 key-management wpa version 2 || AP1 uses WPA2"
  ],
  "given": [
   "PC1",
   "Laptop1"
  ],
  "note": "The network STAFF is protected with WPA2. A PC on the cable and a laptop on the air are in the same network, because an access point is a bridge.",
  "try": "On Laptop1, type \"wifi join STAFF wrongpass\". Follow the steps and see where it stops.",
  "viva": [
   "Is the password sent through the air when you join?",
   "No. Both sides mix it with two random numbers and compare the results. Only someone who knows the password gets the same check value."
  ],
  "group": "Wi-Fi"
 },
 {
  "id": "wifi-home",
  "name": "A home network: Wi-Fi, DHCP and one public address",
  "devs": [
   {
    "n": "Laptop1",
    "t": "laptop",
    "x": 120,
    "y": 180
   },
   {
    "n": "Phone1",
    "t": "phone",
    "x": 120,
    "y": 380
   },
   {
    "n": "AP1",
    "t": "ap",
    "x": 290,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 520,
    "y": 280
   },
   {
    "n": "ISP",
    "t": "router",
    "x": 700,
    "y": 280
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 890,
    "y": 280
   }
  ],
  "cables": [
   [
    "AP1",
    "g0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ISP",
    "g0/1"
   ],
   [
    "ISP",
    "g0/0",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "AP1",
    "lines": [
     "dot11 ssid HOME",
     " authentication open",
     " authentication key-management wpa version 2",
     " wpa-psk ascii 0 mango-tree-9",
     " guest-mode",
     "interface dot11radio 0",
     " encryption mode ciphers aes-ccm",
     " ssid HOME",
     " channel 11",
     " no shutdown"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip nat inside                                  ! the private side",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.2 255.255.255.252",
     " ip nat outside                                 ! the public side",
     " no shutdown",
     "ip dhcp excluded-address 192.168.1.1",
     "ip dhcp pool HOME",
     " network 192.168.1.0 255.255.255.0",
     " default-router 192.168.1.1",
     "access-list 1 permit 192.168.1.0 0.0.0.255",
     "ip nat inside source list 1 interface g0/1 overload",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1            ! everything else goes to the provider"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.252",
     " no shutdown",
     "interface g0/0",
     " ip address 203.0.113.81 255.255.255.240",
     " no shutdown"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 203.0.113.82 255.255.255.240 203.0.113.81"
    ]
   },
   {
    "d": "Laptop1",
    "lines": [
     "wifi join HOME mango-tree-9"
    ]
   },
   {
    "d": "Phone1",
    "lines": [
     "wifi join HOME mango-tree-9"
    ]
   }
  ],
  "tests": [
   "wifi Laptop1 AP1",
   "dhcp Laptop1 192.168.1.0/24",
   "dhcp Phone1 192.168.1.0/24",
   "ping Laptop1 SRV",
   "web Phone1 SRV",
   "nat R1"
  ],
  "given": [
   "ISP",
   "SRV",
   "Laptop1",
   "Phone1"
  ],
  "note": "What a home router does in one box is done here by two devices. AP1 brings the laptop and the phone in, and R1 gives them addresses and shares one public address. Begin with \"ip dhcp\" on Laptop1.",
  "try": "Type \"ip dhcp\" on Phone1 too, then \"web 203.0.113.82\". Look at \"show ip nat translations\" on R1.",
  "viva": [
   "Which three devices are inside a home Wi-Fi router?",
   "An access point, a switch, and a router with NAT and a DHCP server."
  ],
  "group": "Wi-Fi"
 },
 {
  "id": "wifi-roaming",
  "name": "Two access points, one network",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 500,
    "y": 60
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 190
   },
   {
    "n": "AP1",
    "t": "ap",
    "x": 230,
    "y": 270
   },
   {
    "n": "AP2",
    "t": "ap",
    "x": 770,
    "y": 270
   },
   {
    "n": "Laptop1",
    "t": "laptop",
    "x": 160,
    "y": 420
   },
   {
    "n": "Phone1",
    "t": "phone",
    "x": 840,
    "y": 420
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "AP1",
    "g0",
    "S1",
    "f0/2"
   ],
   [
    "AP2",
    "g0",
    "S1",
    "f0/3"
   ]
  ],
  "blocks": [
   {
    "d": "AP1",
    "lines": [
     "dot11 ssid CAMPUS",
     " authentication open",
     " authentication key-management wpa version 2",
     " wpa-psk ascii 0 library-first",
     " guest-mode",
     "interface dot11radio 0",
     " encryption mode ciphers aes-ccm",
     " ssid CAMPUS",
     " channel 1",
     " no shutdown"
    ]
   },
   {
    "d": "AP2",
    "lines": [
     "dot11 ssid CAMPUS                               ! the same name",
     " authentication open",
     " authentication key-management wpa version 2",
     " wpa-psk ascii 0 library-first                  ! and the same password",
     " guest-mode",
     "interface dot11radio 0",
     " encryption mode ciphers aes-ccm",
     " ssid CAMPUS",
     " channel 6                                      ! but another channel",
     " no shutdown"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0"
    ]
   },
   {
    "d": "Laptop1",
    "lines": [
     "ip 192.168.1.20 255.255.255.0",
     "wifi join CAMPUS library-first"
    ]
   },
   {
    "d": "Phone1",
    "lines": [
     "ip 192.168.1.21 255.255.255.0",
     "wifi join CAMPUS library-first"
    ]
   }
  ],
  "tests": [
   "wifi Laptop1 AP1",
   "wifi Phone1 AP2",
   "channels AP1 AP2",
   "ping Laptop1 PC1",
   "ping Phone1 Laptop1"
  ],
  "given": [
   "PC1",
   "Laptop1",
   "Phone1"
  ],
  "note": "Both access points send the same name with the same password. Laptop1 can walk through the building and stay connected. The channels 1 and 6 don't overlap.",
  "try": "Drag Laptop1 slowly from AP1 to AP2. Ping PC1 on the way and see which access point it uses.",
  "viva": [
   "Why should neighbouring access points use the channels 1, 6 and 11?",
   "Each channel is wider than the step to the next one. Only channels that are 5 apart don't disturb each other, and 1, 6 and 11 are the three that fit."
  ],
  "group": "Wi-Fi"
 },
 {
  "id": "wifi-guest",
  "name": "Guest Wi-Fi in its own VLAN",
  "devs": [
   {
    "n": "R1",
    "t": "router",
    "x": 500,
    "y": 70
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 500,
    "y": 210
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 200,
    "y": 210
   },
   {
    "n": "AP1",
    "t": "ap",
    "x": 760,
    "y": 250
   },
   {
    "n": "Laptop1",
    "t": "laptop",
    "x": 620,
    "y": 400
   },
   {
    "n": "Phone1",
    "t": "phone",
    "x": 880,
    "y": 400
   }
  ],
  "cables": [
   [
    "R1",
    "g0/0",
    "S1",
    "g0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "AP1",
    "g0",
    "S1",
    "f0/24"
   ]
  ],
  "blocks": [
   {
    "d": "AP1",
    "lines": [
     "dot11 ssid STAFF",
     " vlan 10                                        ! frames get the tag 10",
     " authentication open",
     " authentication key-management wpa version 2",
     " wpa-psk ascii 0 staffroom22",
     " mbssid guest-mode                              ! visible, although there are two networks",
     "dot11 ssid GUEST",
     " vlan 20",
     " authentication open                            ! no password for guests",
     " mbssid guest-mode",
     "interface dot11radio 0",
     " encryption vlan 10 mode ciphers aes-ccm",
     " mbssid",
     " ssid STAFF",
     " ssid GUEST",
     " channel 6",
     " no shutdown"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     " name STAFF",
     "vlan 20",
     " name GUEST",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/24                                 ! to the access point",
     " switchport mode trunk",
     "interface g0/1                                  ! to the router",
     " switchport mode trunk"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " no shutdown",
     "interface g0/0.10",
     " encapsulation dot1Q 10",
     " ip address 192.168.10.1 255.255.255.0",
     "interface g0/0.20",
     " encapsulation dot1Q 20",
     " ip address 192.168.20.1 255.255.255.0",
     " ip access-group 100 in                         ! check what comes from the guests",
     "ip dhcp excluded-address 192.168.10.1 192.168.10.10",
     "ip dhcp excluded-address 192.168.20.1",
     "ip dhcp pool STAFF",
     " network 192.168.10.0 255.255.255.0",
     " default-router 192.168.10.1",
     "ip dhcp pool GUEST",
     " network 192.168.20.0 255.255.255.0",
     " default-router 192.168.20.1",
     "access-list 100 deny ip 192.168.20.0 0.0.0.255 192.168.10.0 0.0.0.255",
     "access-list 100 permit ip any any               ! this also lets the DHCP requests in"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.10 255.255.255.0 192.168.10.1"
    ]
   },
   {
    "d": "Laptop1",
    "lines": [
     "wifi join STAFF staffroom22"
    ]
   },
   {
    "d": "Phone1",
    "lines": [
     "wifi join GUEST"
    ]
   }
  ],
  "tests": [
   "dhcp Laptop1 192.168.10.0/24",
   "dhcp Phone1 192.168.20.0/24",
   "ping Laptop1 PC1",
   "noping Phone1 PC1",
   "ping Phone1 R1:g0/0.20",
   "trunk S1 f0/24"
  ],
  "given": [
   "PC1",
   "Laptop1",
   "Phone1"
  ],
  "note": "One access point sends two networks. STAFF is VLAN 10 and GUEST is VLAN 20. An access list keeps guests away from the staff. Type \"ip dhcp\" on both devices first.",
  "try": "Let Phone1 join STAFF with the password staffroom22 and ask for a new address with \"ip dhcp\".",
  "viva": [
   "How does one cable carry both wireless networks?",
   "It is a trunk. The access point puts the VLAN tag of the network on each frame."
  ],
  "group": "Wi-Fi"
 },
 {
  "id": "vlsm",
  "name": "Divide one network with VLSM",
  "devs": [
   {
    "n": "LAB",
    "t": "pc",
    "x": 80,
    "y": 440
   },
   {
    "n": "R1",
    "t": "router",
    "x": 330,
    "y": 220
   },
   {
    "n": "OFFICE",
    "t": "pc",
    "x": 420,
    "y": 460
   },
   {
    "n": "R2",
    "t": "router",
    "x": 680,
    "y": 220
   },
   {
    "n": "LIB",
    "t": "pc",
    "x": 900,
    "y": 440
   }
  ],
  "cables": [
   [
    "LAB",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "OFFICE",
    "f0",
    "R1",
    "g0/2"
   ],
   [
    "R1",
    "g0/1",
    "R2",
    "g0/1"
   ],
   [
    "R2",
    "g0/0",
    "LIB",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "LAB",
    "lines": [
     "ip 192.168.10.2 255.255.255.128 192.168.10.1"
    ]
   },
   {
    "d": "OFFICE",
    "lines": [
     "ip 192.168.10.130 255.255.255.192 192.168.10.129"
    ]
   },
   {
    "d": "LIB",
    "lines": [
     "ip 192.168.10.194 255.255.255.224 192.168.10.193"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0                                        ! lab: 126 usable addresses",
     " ip address 192.168.10.1 255.255.255.128              ! 192.168.10.0/25",
     " no shutdown",
     "interface g0/2                                        ! office: 62 usable",
     " ip address 192.168.10.129 255.255.255.192            ! 192.168.10.128/26",
     " no shutdown",
     "interface g0/1                                        ! link: 2 usable",
     " ip address 192.168.10.225 255.255.255.252            ! 192.168.10.224/30",
     " no shutdown",
     "ip route 192.168.10.192 255.255.255.224 192.168.10.226"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0                                        ! library: 30 usable",
     " ip address 192.168.10.193 255.255.255.224            ! 192.168.10.192/27",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.10.226 255.255.255.252",
     " no shutdown",
     "ip route 192.168.10.0 255.255.255.0 192.168.10.225    ! one summary for the rest"
    ]
   }
  ],
  "tests": [
   "ping LAB LIB",
   "ping OFFICE LIB",
   "ping LAB OFFICE"
  ],
  "given": [
   "LAB",
   "OFFICE",
   "LIB"
  ],
  "note": "From 192.168.10.0/24, give 100 addresses to the lab, 50 to the office, 20 to the library and 2 to the link. Waste as little as possible.",
  "try": "Which addresses are still free? Check with the VLSM machine.",
  "viva": [
   "What is the first rule of VLSM?",
   "Start with the largest network and go down to the smallest."
  ],
  "group": "Complete networks"
 },
 {
  "id": "two-offices",
  "name": "Two offices with OSPF, DHCP and VLANs",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 70,
    "y": 120
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 70,
    "y": 440
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 240,
    "y": 280
   },
   {
    "n": "R1",
    "t": "router",
    "x": 440,
    "y": 280
   },
   {
    "n": "R2",
    "t": "router",
    "x": 700,
    "y": 280
   },
   {
    "n": "PC3",
    "t": "pc",
    "x": 910,
    "y": 280
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "s0/0/0",
    "R2",
    "s0/0/0"
   ],
   [
    "R2",
    "g0/0",
    "PC3",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     " name SALES",
     "vlan 20",
     " name ACCOUNTS",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface g0/1",
     " switchport mode trunk"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " no shutdown",
     "interface g0/0.10",
     " encapsulation dot1Q 10",
     " ip address 10.1.10.1 255.255.255.0",
     "interface g0/0.20",
     " encapsulation dot1Q 20",
     " ip address 10.1.20.1 255.255.255.0",
     "interface s0/0/0",
     " ip address 10.0.0.1 255.255.255.252",
     " clock rate 128000",
     " no shutdown",
     "ip dhcp excluded-address 10.1.10.1",
     "ip dhcp excluded-address 10.1.20.1",
     "ip dhcp pool SALES",
     " network 10.1.10.0 255.255.255.0",
     " default-router 10.1.10.1",
     "ip dhcp pool ACCOUNTS",
     " network 10.1.20.0 255.255.255.0",
     " default-router 10.1.20.1",
     "router ospf 1",
     " network 10.1.0.0 0.0.255.255 area 0",
     " network 10.0.0.0 0.0.0.3 area 0"
    ]
   },
   {
    "d": "R2",
    "lines": [
     "interface g0/0",
     " ip address 10.2.0.1 255.255.255.0",
     " no shutdown",
     "interface s0/0/0",
     " ip address 10.0.0.2 255.255.255.252",
     " no shutdown",
     "ip dhcp excluded-address 10.2.0.1",
     "ip dhcp pool BRANCH",
     " network 10.2.0.0 255.255.255.0",
     " default-router 10.2.0.1",
     "router ospf 1",
     " network 10.2.0.0 0.0.0.255 area 0",
     " network 10.0.0.0 0.0.0.3 area 0"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 10.1.10.0/24",
   "dhcp PC2 10.1.20.0/24",
   "dhcp PC3 10.2.0.0/24",
   "ping PC1 PC3",
   "ping PC2 PC1",
   "route R2 10.1.10.0/24 O"
  ],
  "given": [],
  "note": "Head office has two VLANs and gives out addresses. The branch is joined by OSPF over a serial line.",
  "try": "Add a third VLAN for guests that can't reach the branch.",
  "viva": [
   "Which protocols are at work when PC1 pings PC3?",
   "DHCP gave the address, ARP finds the gateway, 802.1Q carries the VLAN, OSPF supplied the route, and ICMP is the ping itself."
  ],
  "group": "Complete networks"
 },
 {
  "id": "college",
  "name": "A small college network",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 70,
    "y": 110
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 70,
    "y": 290
   },
   {
    "n": "WEB",
    "t": "server",
    "x": 70,
    "y": 470
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 260,
    "y": 290
   },
   {
    "n": "R1",
    "t": "router",
    "x": 470,
    "y": 290
   },
   {
    "n": "ISP",
    "t": "router",
    "x": 700,
    "y": 290
   },
   {
    "n": "PC9",
    "t": "pc",
    "x": 910,
    "y": 290
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "WEB",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ISP",
    "g0/1"
   ],
   [
    "ISP",
    "g0/0",
    "PC9",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.10.10 255.255.255.0 192.168.10.1"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.20.10 255.255.255.0 192.168.20.1"
    ]
   },
   {
    "d": "WEB",
    "lines": [
     "ip 192.168.30.80 255.255.255.0 192.168.30.1"
    ]
   },
   {
    "d": "PC9",
    "lines": [
     "ip 198.51.100.10 255.255.255.0 198.51.100.1"
    ]
   },
   {
    "d": "ISP",
    "lines": [
     "interface g0/0",
     " ip address 198.51.100.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.252",
     " no shutdown"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "vlan 10",
     " name STAFF",
     "vlan 20",
     " name STUDENTS",
     "vlan 30",
     " name SERVERS",
     "interface f0/1",
     " switchport mode access",
     " switchport access vlan 10",
     "interface f0/2",
     " switchport mode access",
     " switchport access vlan 20",
     "interface f0/3",
     " switchport mode access",
     " switchport access vlan 30",
     "interface g0/1",
     " switchport mode trunk"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " no shutdown",
     "interface g0/0.10",
     " encapsulation dot1Q 10",
     " ip address 192.168.10.1 255.255.255.0",
     " ip nat inside",
     "interface g0/0.20",
     " encapsulation dot1Q 20",
     " ip address 192.168.20.1 255.255.255.0",
     " ip nat inside",
     " ip access-group STUDENTS in",
     "interface g0/0.30",
     " encapsulation dot1Q 30",
     " ip address 192.168.30.1 255.255.255.0",
     " ip nat inside",
     "interface g0/1",
     " ip address 203.0.113.2 255.255.255.252",
     " ip nat outside",
     " no shutdown",
     "ip access-list extended STUDENTS",
     " deny ip any 192.168.10.0 0.0.0.255",
     " permit ip any any",
     "access-list 1 permit 192.168.0.0 0.0.255.255",
     "ip nat inside source list 1 interface g0/1 overload",
     "ip nat inside source static tcp 192.168.30.80 80 203.0.113.2 80",
     "ip route 0.0.0.0 0.0.0.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 PC9",
   "ping PC2 PC9",
   "noping PC2 PC1",
   "web PC2 WEB",
   "web PC9 203.0.113.2",
   "nat R1 PC1"
  ],
  "given": [
   "PC1",
   "PC2",
   "WEB",
   "PC9",
   "ISP"
  ],
  "note": "Staff and students in their own VLANs, one internet address for all, a web server that the world can reach, and students kept away from the staff.",
  "try": "Draw this network on paper from memory and explain what each line of R1 does.",
  "viva": [
   "In which order does a router work on a packet that goes from inside to outside?",
   "Access list in, routing, NAT, access list out. From outside to inside, NAT comes before routing."
  ],
  "group": "Complete networks"
 },
 {
  "id": "sec-telnet",
  "name": "Read a password: Telnet and SSH",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 130
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 130,
    "y": 400
   },
   {
    "n": "H1",
    "t": "hub",
    "x": 420,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 760,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "H1",
    "f0/1"
   ],
   [
    "ATT",
    "f0",
    "H1",
    "f0/2"
   ],
   [
    "H1",
    "f0/3",
    "R1",
    "g0/0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "hostname R1",
     "ip domain-name college.local          ! needed to name the keys",
     "crypto key generate rsa               ! SSH needs keys",
     "ip ssh version 2",
     "username admin secret Neem-Tree-41",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "line vty 0 4",
     " login local",
     " transport input ssh                  ! Telnet is refused"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.66 255.255.255.0 192.168.1.1",
     "capture on"
    ]
   }
  ],
  "tests": [
   "tcp PC1 R1 22",
   "notcp PC1 R1 23",
   "nosniff ATT PC1 R1 22",
   "login PC1 R1 admin Neem-Tree-41"
  ],
  "given": [
   "PC1",
   "ATT"
  ],
  "note": "The attacker hangs on the same hub and reads everything. With SSH, only scrambled data arrives there.",
  "try": "Allow Telnet with \"transport input all\". Type \"telnet 192.168.1.1\" on PC1, log in, and look at \"capture show\" on ATT.",
  "viva": [
   "Why is Telnet unsafe?",
   "It sends the user name and the password as plain text. Anyone who gets the packets can read them."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-macflood",
  "name": "MAC flooding, and port security",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 130
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 130,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 460,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 800,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "SRV",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "ATT",
    "f0",
    "S1",
    "f0/3"
   ]
  ],
  "blocks": [
   {
    "d": "S1",
    "lines": [
     "interface range f0/1 - 3",
     " switchport mode access                       ! port security needs a fixed mode",
     " switchport port-security                     ! allow only known devices",
     " switchport port-security maximum 2           ! at most two addresses",
     " switchport port-security violation shutdown  ! more than that: shut the port"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.1.80 255.255.255.0"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.66 255.255.255.0",
     "capture on",
     "attack macflood"
    ]
   }
  ],
  "tests": [
   "nofull S1",
   "nowatch ATT PC1 SRV",
   "ping PC1 SRV"
  ],
  "given": [
   "PC1",
   "SRV",
   "ATT"
  ],
  "note": "A switch remembers which address is behind which port. The attacker fills that table with false addresses. Port security allows two addresses on the port and then shuts it.",
  "try": "Type \"no switchport port-security\" on f0/3, then \"attack macflood\" on ATT. Ping from PC1 to SRV and look at \"capture show\" on ATT.",
  "viva": [
   "What does a switch do when its MAC table is full?",
   "It can't learn new addresses, so it sends frames for them out of every port, like a hub."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-arp",
  "name": "ARP spoofing, and ARP inspection",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 130
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 130,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 460,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 800,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "ATT",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "ip dhcp excluded-address 192.168.1.1 192.168.1.10",
     "ip dhcp pool LAN",
     " network 192.168.1.0 255.255.255.0",
     " default-router 192.168.1.1",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "ip dhcp snooping                  ! watch DHCP and write down who got which address",
     "ip dhcp snooping vlan 1",
     "ip arp inspection vlan 1          ! compare every ARP message with that list",
     "interface g0/1",
     " ip dhcp snooping trust           ! the real DHCP server is behind this port",
     " ip arp inspection trust          ! the router has a fixed address, so it is not in the list"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip dhcp"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.66 255.255.255.0 192.168.1.1",
     "capture on",
     "attack arpspoof 192.168.1.11 192.168.1.1"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.1.0/24",
   "nomitm ATT PC1 R1",
   "ping PC1 R1"
  ],
  "given": [
   "R1",
   "PC1",
   "ATT"
  ],
  "note": "The attacker tells PC1 \"I am the gateway\" and tells the gateway \"I am PC1\". The switch compares each ARP message with the list of addresses that DHCP gave out, and throws the lies away.",
  "try": "Type \"no ip arp inspection vlan 1\" on S1. Ping from PC1 to R1 and follow the packet: it goes through ATT.",
  "viva": [
   "Why does ARP believe a false answer?",
   "ARP has no check of who is speaking. A device stores any answer, even if it never asked."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-dhcp",
  "name": "A false DHCP server, and DHCP snooping",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 130
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 120,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 370,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 640,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 890,
    "y": 260
   }
  ],
  "cables": [
   [
    "ATT",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC1",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "ip dhcp excluded-address 192.168.1.1 192.168.1.10",
     "ip dhcp pool LAN",
     " network 192.168.1.0 255.255.255.0",
     " default-router 192.168.1.1",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "ip dhcp snooping              ! check DHCP messages",
     "ip dhcp snooping vlan 1       ! in this VLAN",
     "interface g0/1",
     " ip dhcp snooping trust       ! only here may a DHCP server answer"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.66 255.255.255.0 192.168.1.1",
     "capture on",
     "attack dhcp"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip dhcp"
    ]
   }
  ],
  "tests": [
   "gateway PC1 192.168.1.1",
   "nomitm ATT PC1 SRV",
   "ping PC1 SRV"
  ],
  "given": [
   "R1",
   "SRV",
   "ATT",
   "PC1"
  ],
  "note": "The attacker answers DHCP questions faster than the router and names itself as the gateway. DHCP snooping allows such answers only on the trusted port.",
  "try": "Type \"no ip dhcp snooping\" on S1 and \"ip dhcp\" on PC1. Which gateway does PC1 have now? Ping SRV and follow the packet.",
  "viva": [
   "Which ports should be trusted for DHCP snooping?",
   "Only the ports that lead to the real DHCP server. All ports for users stay untrusted."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-starve",
  "name": "DHCP starvation",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 110
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 130,
    "y": 260
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 130,
    "y": 410
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 460,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 800,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "ATT",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "ip dhcp excluded-address 192.168.1.1",
     "ip dhcp pool LAN",
     " network 192.168.1.0 255.255.255.240",
     " default-router 192.168.1.1",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.240",
     " no shutdown"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "interface range f0/1 - 3",
     " switchport mode access",
     " switchport port-security                  ! count the addresses on each port",
     " switchport port-security maximum 3        ! three are enough for one desk"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "attack starve"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip dhcp"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.1.0/28",
   "dhcp PC2 192.168.1.0/28",
   "ping PC1 R1",
   "has S1 switchport port-security || S1 uses port security"
  ],
  "given": [
   "R1",
   "ATT",
   "PC1"
  ],
  "note": "The attacker asks for an address again and again, each time as another device, until the pool is empty. The next real PC gets nothing.",
  "try": "Take port security away from f0/2 and type \"attack starve\" on ATT. Then type \"ip dhcp\" on PC2, which has no address yet.",
  "viva": [
   "Why does port security help against DHCP starvation?",
   "Every request comes with a new MAC address. The port allows only a few and then shuts down."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-dns",
  "name": "DNS spoofing: the wrong bank",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 130
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 120,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 370,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 640,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 890,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "ATT",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "ip dhcp excluded-address 192.168.1.1 192.168.1.10",
     "ip dhcp pool LAN",
     " network 192.168.1.0 255.255.255.0",
     " default-router 192.168.1.1",
     " dns-server 192.168.2.80",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "S1",
    "lines": [
     "ip dhcp snooping",
     "ip dhcp snooping vlan 1",
     "ip arp inspection vlan 1          ! without false ARP answers, the attacker never sees the question",
     "interface g0/1",
     " ip dhcp snooping trust",
     " ip arp inspection trust"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1",
     "record www.bank.in 192.168.2.80"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip dhcp"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.66 255.255.255.0 192.168.1.1",
     "attack arpspoof 192.168.1.11 192.168.1.1",
     "attack dnsspoof www.bank.in 192.168.1.66"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.1.0/24",
   "resolves PC1 www.bank.in 192.168.2.80",
   "browse PC1 www.bank.in"
  ],
  "given": [
   "R1",
   "SRV",
   "PC1",
   "ATT"
  ],
  "note": "The attacker stands between PC1 and the DNS server and answers in its name. PC1 would open the attacker's page under the right name. ARP inspection keeps the attacker out of the way.",
  "try": "Type \"no ip arp inspection vlan 1\" on S1. Then type \"nslookup www.bank.in\" on PC1. Whose address is that?",
  "viva": [
   "The name in the browser is right, but the page is false. How can that be?",
   "The name was turned into a wrong address. HTTPS helps here, because the false server has no valid certificate for that name."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-scan",
  "name": "Port scan: which doors are open?",
  "devs": [
   {
    "n": "ATT",
    "t": "attacker",
    "x": 130,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 460,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 800,
    "y": 400
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 800,
    "y": 120
   }
  ],
  "cables": [
   [
    "ATT",
    "f0",
    "R1",
    "g0/1"
   ],
   [
    "R1",
    "g0/0",
    "SRV",
    "f0"
   ],
   [
    "R1",
    "g0/2",
    "PC1",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " ip access-group WEB in                              ! check what comes from outside",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "ip access-list extended WEB",
     " permit tcp any host 192.168.2.80 eq 80              ! the web page is for everyone",
     " deny ip any any                                     ! nothing else"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1",
     "service ftp on",
     "service telnet on",
     "service rdp on"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 203.0.113.66 255.255.255.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "ports ATT SRV 80",
   "web PC1 SRV",
   "tcp PC1 SRV 21"
  ],
  "given": [
   "SRV",
   "PC1",
   "ATT"
  ],
  "note": "The server runs web, FTP, Telnet and Remote Desktop. From outside, a scan should find only the web page.",
  "try": "Take the access list off with \"no ip access-group WEB in\", and scan SRV again from ATT.",
  "viva": [
   "What is the difference between closed and filtered?",
   "Closed: the device answers that nothing listens there. Filtered: no answer comes, or a firewall refuses, so the scanner learns nothing."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-spoof",
  "name": "IP spoofing: a false sender",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 120
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 120,
    "y": 400
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 830,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "ATT",
    "f0",
    "R1",
    "g0/1"
   ],
   [
    "R1",
    "g0/2",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " ip verify unicast source reachable-via rx     ! is this the way back to the sender? If not, throw it away",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.3.1 255.255.255.0",
     " ip access-group 10 out",
     " no shutdown",
     "access-list 10 permit host 192.168.1.10        ! only the admin PC"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.2.66 255.255.255.0 192.168.2.1"
    ]
   }
  ],
  "tests": [
   "ping PC1 SRV",
   "noping ATT SRV",
   "nospoof ATT 192.168.1.10 SRV"
  ],
  "given": [
   "PC1",
   "SRV",
   "ATT"
  ],
  "note": "Only the address of the admin PC may reach the server. The attacker simply writes that address on its packets. The router checks whether a source fits the side it comes from.",
  "try": "Take \"ip verify unicast source reachable-via rx\" off g0/1, and type \"attack spoof 192.168.1.10 192.168.3.80\" on ATT.",
  "viva": [
   "Does an attacker see the answers to spoofed packets?",
   "Usually not. They go to the real owner of the address. That is enough for a flood, but not for a normal connection."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-synflood",
  "name": "SYN flood, and TCP intercept",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 120
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 120,
    "y": 400
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 830,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "ATT",
    "f0",
    "R1",
    "g0/1"
   ],
   [
    "R1",
    "g0/2",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "access-list 101 permit tcp any host 192.168.3.80 eq 80    ! protect the web server",
     "ip tcp intercept list 101                                 ! the router takes the first part of the handshake",
     "ip tcp intercept mode intercept"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.2.66 255.255.255.0 192.168.2.1",
     "attack synflood 192.168.3.80 80"
    ]
   }
  ],
  "tests": [
   "web PC1 SRV",
   "ping PC1 SRV"
  ],
  "given": [
   "PC1",
   "SRV",
   "ATT"
  ],
  "note": "The attacker opens thousands of connections and never finishes one. The server keeps a place for each and has none left for real visitors. The router answers the SYN packets itself.",
  "try": "Type \"no ip tcp intercept list 101\" on R1. Then open the page of SRV from PC1.",
  "viva": [
   "What is a half-open connection?",
   "The server has answered the SYN with SYN-ACK and waits for the ACK. Until then it keeps memory for the connection."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-ddos",
  "name": "A DDoS attack from three bots",
  "devs": [
   {
    "n": "BOT1",
    "t": "attacker",
    "x": 110,
    "y": 110
   },
   {
    "n": "BOT2",
    "t": "attacker",
    "x": 110,
    "y": 260
   },
   {
    "n": "BOT3",
    "t": "attacker",
    "x": 110,
    "y": 410
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 340,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 590,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 860,
    "y": 260
   },
   {
    "n": "PC1",
    "t": "pc",
    "x": 590,
    "y": 450
   }
  ],
  "cables": [
   [
    "BOT1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "BOT2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "BOT3",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/1"
   ],
   [
    "R1",
    "g0/0",
    "SRV",
    "f0"
   ],
   [
    "PC1",
    "f0",
    "R1",
    "g0/2"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " ip access-group 110 in                         ! check what comes from the internet",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "access-list 110 deny udp any host 192.168.3.80  ! a web server needs no UDP",
     "access-list 110 permit ip any any"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "BOT1",
    "lines": [
     "ip 203.0.113.11 255.255.255.0 203.0.113.1",
     "attack udpflood 192.168.3.80"
    ]
   },
   {
    "d": "BOT2",
    "lines": [
     "ip 203.0.113.12 255.255.255.0 203.0.113.1",
     "attack udpflood 192.168.3.80"
    ]
   },
   {
    "d": "BOT3",
    "lines": [
     "ip 203.0.113.13 255.255.255.0 203.0.113.1",
     "attack udpflood 192.168.3.80"
    ]
   }
  ],
  "tests": [
   "web PC1 SRV",
   "ping PC1 SRV",
   "web BOT1 SRV"
  ],
  "given": [
   "SRV",
   "PC1",
   "BOT1",
   "BOT2",
   "BOT3"
  ],
  "note": "Each bot sends 40 Mbit/s, and the line of the server takes 100. One bot is only annoying. Three together shut the page. The access list stops UDP, which this server doesn't need.",
  "try": "Take the access list off g0/1. Then type \"attack stop\" on one bot. Does the page open again?",
  "viva": [
   "Why is a DDoS attack harder to stop than a DoS attack?",
   "It comes from many devices at once, so blocking one address doesn't help."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-syslog",
  "name": "Collect messages with syslog",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 120
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 120,
    "y": 400
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 830,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "ATT",
    "f0",
    "R1",
    "g0/1"
   ],
   [
    "R1",
    "g0/2",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " ip access-group 120 in",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "access-list 120 permit tcp any host 192.168.3.80 eq 80",
     "access-list 120 deny ip any any log            ! log writes a message for every match",
     "logging host 192.168.3.80                      ! send the messages to the server",
     "logging trap informational                     ! levels 0 to 6"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1",
     "service telnet on",
     "service syslog on"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.2.66 255.255.255.0 192.168.2.1"
    ]
   }
  ],
  "tests": [
   "web PC1 SRV",
   "notcp ATT SRV 23",
   "logged SRV denied tcp 192.168.2.66 || SRV has a message about the attempt of ATT"
  ],
  "given": [
   "PC1",
   "SRV",
   "ATT"
  ],
  "note": "The access list ends with \"log\", so the router writes a message for each blocked packet and sends it to the log server. There it stays, even if someone breaks into the router.",
  "try": "Type \"connect 192.168.3.80 23\" on ATT, then \"syslog\" on SRV and \"show logging\" on R1.",
  "viva": [
   "Why should the messages go to another device?",
   "An attacker who gets into the router can delete its messages. The copy on the server is still there."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-span",
  "name": "Watch the network with a mirror port",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 130
   },
   {
    "n": "PC2",
    "t": "pc",
    "x": 130,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 460,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 800,
    "y": 130
   },
   {
    "n": "MON",
    "t": "pc",
    "x": 800,
    "y": 400
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PC2",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "SRV",
    "f0",
    "S1",
    "f0/3"
   ],
   [
    "MON",
    "f0",
    "S1",
    "f0/24"
   ]
  ],
  "blocks": [
   {
    "d": "S1",
    "lines": [
     "monitor session 1 source interface f0/3         ! copy what the server sends and gets",
     "monitor session 1 destination interface f0/24   ! the monitoring PC is here"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0"
    ]
   },
   {
    "d": "PC2",
    "lines": [
     "ip 192.168.1.11 255.255.255.0"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.1.80 255.255.255.0"
    ]
   },
   {
    "d": "MON",
    "lines": [
     "ip 192.168.1.90 255.255.255.0",
     "capture on"
    ]
   }
  ],
  "tests": [
   "watch MON PC1 SRV",
   "nowatch MON PC1 PC2",
   "ping PC1 SRV"
  ],
  "given": [
   "PC1",
   "PC2",
   "SRV",
   "MON"
  ],
  "note": "A switch sends frames only where they belong, so a monitoring PC sees nothing. SPAN copies the traffic of one port to it.",
  "try": "Ping from PC1 to SRV and type \"capture show\" on MON. Then ping MON itself. Why doesn't it answer?",
  "viva": [
   "What is SPAN used for?",
   "It copies traffic to a port where a monitoring PC or an intrusion detection system can read it."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-netflow",
  "name": "Who talks to whom? Traffic flows",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 120
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 120,
    "y": 400
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 830,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "ATT",
    "f0",
    "R1",
    "g0/1"
   ],
   [
    "R1",
    "g0/2",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip flow ingress                    ! count what comes in here",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " ip flow ingress",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.2.66 255.255.255.0 192.168.2.1",
     "attack pingflood 192.168.3.80"
    ]
   }
  ],
  "tests": [
   "web PC1 SRV",
   "flow R1 PC1 SRV",
   "flow R1 ATT SRV"
  ],
  "given": [
   "PC1",
   "SRV",
   "ATT"
  ],
  "note": "The router counts packets by sender, receiver and service. Normal use gives small numbers. A flood stands out at once.",
  "try": "Open the page of SRV from PC1, type \"attack pingflood 192.168.3.80\" on ATT, and then \"show ip cache flow\" on R1.",
  "viva": [
   "What is a baseline?",
   "A record of normal traffic. Only when you know what is normal can you see what is strange."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-guess",
  "name": "Guess a password, and stop the guessing",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 120
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 130,
    "y": 400
   },
   {
    "n": "R1",
    "t": "router",
    "x": 540,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "ATT",
    "f0",
    "R1",
    "g0/1"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "hostname R1",
     "ip domain-name college.local",
     "crypto key generate rsa",
     "username admin secret Mango-Rain-72                ! long, and on no list",
     "login block-for 120 attempts 3 within 60           ! three wrong ones: no logins for 120 seconds",
     "login quiet-mode access-class 10                   ! but this list may still log in",
     "login on-failure log",
     "access-list 10 permit host 192.168.1.10",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "line vty 0 4",
     " login local",
     " transport input ssh"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.2.66 255.255.255.0 192.168.2.1"
    ]
   }
  ],
  "tests": [
   "noguess ATT R1",
   "login PC1 R1 admin Mango-Rain-72",
   "has R1 login block-for || R1 limits the number of attempts"
  ],
  "given": [
   "PC1",
   "ATT"
  ],
  "note": "The attacker tries a list of common passwords. After three wrong ones, the router takes no more logins for two minutes. The admin PC may still log in.",
  "try": "Change the password to cisco123 and remove \"login block-for\". Type \"attack guess 192.168.2.1\" on ATT.",
  "viva": [
   "Which two things stop password guessing?",
   "A long password that is on no list, and a limit on the number of attempts."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-radius",
  "name": "AAA: one server knows all users",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 830,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "hostname R1",
     "ip domain-name college.local",
     "crypto key generate rsa",
     "username backup secret Spare-Key-9                        ! for the day when the server is down",
     "aaa new-model                                             ! use AAA for every login",
     "aaa authentication login default group radius local       ! ask the server first, then the own list",
     "aaa accounting exec default start-stop group radius       ! tell the server who logged in",
     "radius server CAMPUS",
     " address ipv4 192.168.3.80 auth-port 1812 acct-port 1813",
     " key chalk-dust                                           ! the same key as on the server",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "line vty 0 4",
     " transport input ssh"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1",
     "service radius on",
     "radius client 192.168.3.1 chalk-dust",
     "radius user asha Lotus-88",
     "radius user ravi Tabla-56 level 15"
    ]
   }
  ],
  "tests": [
   "login PC1 R1 asha Lotus-88",
   "nologin PC1 R1 asha lotus",
   "has R1 login default group radius local || R1 asks RADIUS first, then its own list"
  ],
  "given": [
   "PC1",
   "SRV"
  ],
  "note": "The router doesn't keep the passwords. It asks a RADIUS server. A user is added once and can log in everywhere.",
  "try": "Turn the service off with \"service radius off\" on SRV. Who can still log in? Then look at \"radius log\".",
  "viva": [
   "What do the three As stand for?",
   "Authentication: who are you? Authorization: what may you do? Accounting: what did you do?"
  ],
  "group": "Network security"
 },
 {
  "id": "sec-firewall",
  "name": "A firewall with two zones",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 260
   },
   {
    "n": "WEB",
    "t": "server",
    "x": 830,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "WEB",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "zone security INSIDE",
     "zone security OUTSIDE",
     "class-map type inspect match-any NORMAL            ! which traffic?",
     " match protocol http",
     " match protocol https",
     " match protocol dns",
     " match protocol icmp",
     "policy-map type inspect GO-OUT                     ! what happens to it?",
     " class type inspect NORMAL",
     "  inspect                                          ! allow it and remember the connection",
     "zone-pair security IN-OUT source INSIDE destination OUTSIDE    ! in which direction?",
     " service-policy type inspect GO-OUT",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " zone-member security INSIDE",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " zone-member security OUTSIDE",
     " no shutdown"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "WEB",
    "lines": [
     "ip 203.0.113.80 255.255.255.0 203.0.113.1",
     "service telnet on"
    ]
   }
  ],
  "tests": [
   "web PC1 WEB",
   "ping PC1 WEB",
   "noping WEB PC1",
   "notcp PC1 WEB 23"
  ],
  "given": [
   "PC1",
   "WEB"
  ],
  "note": "Inside may start connections to outside, and the answers come back. Outside can't start anything. The firewall remembers who asked.",
  "try": "Type \"show policy-map type inspect zone-pair sessions\" on R1 after a ping from PC1. Then ping PC1 from WEB.",
  "viva": [
   "What is a stateful firewall?",
   "It remembers open connections. An answer may pass only if it belongs to a connection that was started from the allowed side."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-dmz",
  "name": "A DMZ for the public server",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 120
   },
   {
    "n": "R1",
    "t": "router",
    "x": 460,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 460,
    "y": 460
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 800,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "ATT",
    "f0"
   ],
   [
    "R1",
    "g0/2",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "zone security INSIDE",
     "zone security OUTSIDE",
     "zone security DMZ",
     "class-map type inspect match-any WEB-ONLY",
     " match protocol http",
     "class-map type inspect match-any STAFF",
     " match protocol http",
     " match protocol icmp",
     "policy-map type inspect TO-SERVER            ! for visitors from outside",
     " class type inspect WEB-ONLY",
     "  inspect",
     "policy-map type inspect FROM-STAFF           ! for our own people",
     " class type inspect STAFF",
     "  inspect",
     "zone-pair security OUT-DMZ source OUTSIDE destination DMZ",
     " service-policy type inspect TO-SERVER",
     "zone-pair security IN-DMZ source INSIDE destination DMZ",
     " service-policy type inspect FROM-STAFF",
     "zone-pair security IN-OUT source INSIDE destination OUTSIDE",
     " service-policy type inspect FROM-STAFF",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " zone-member security INSIDE",
     " no shutdown",
     "interface g0/1",
     " ip address 203.0.113.1 255.255.255.0",
     " zone-member security OUTSIDE",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.3.1 255.255.255.0",
     " zone-member security DMZ",
     " no shutdown"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 203.0.113.66 255.255.255.0 203.0.113.1"
    ]
   }
  ],
  "tests": [
   "web ATT SRV",
   "web PC1 SRV",
   "noping ATT SRV",
   "noping ATT PC1",
   "noping SRV PC1"
  ],
  "given": [
   "PC1",
   "SRV",
   "ATT"
  ],
  "note": "Everyone may open the web page, so the server stands in a zone of its own. If someone breaks into it, the staff network is still behind the firewall.",
  "try": "Add \"match protocol icmp\" to the class WEB-ONLY and ping SRV from ATT.",
  "viva": [
   "Why does a public server belong in a DMZ?",
   "It can be attacked from outside. In a zone of its own, a broken server can't be used to reach the inside network."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-ips",
  "name": "Intrusion prevention with signatures",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 120
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 120,
    "y": 400
   },
   {
    "n": "R1",
    "t": "router",
    "x": 480,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 830,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "R1",
    "g0/0"
   ],
   [
    "ATT",
    "f0",
    "R1",
    "g0/1"
   ],
   [
    "R1",
    "g0/2",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "R1",
    "lines": [
     "ip ips name GUARD",
     "ip ips signature-definition",
     " signature 2004 0                        ! the signature for a ping request",
     "  event-action produce-alert             ! write a message",
     "  event-action deny-packet-inline        ! and throw the packet away",
     " signature 3050 0                        ! half-open SYN attack",
     "  event-action produce-alert",
     "  event-action deny-packet-inline",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown",
     "interface g0/2",
     " ip address 192.168.3.1 255.255.255.0",
     " ip ips GUARD out                        ! check everything on its way to the server",
     " no shutdown"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.2.66 255.255.255.0 192.168.2.1",
     "attack synflood 192.168.3.80 80"
    ]
   }
  ],
  "tests": [
   "noping ATT SRV",
   "web ATT SRV",
   "logged R1 Sig:2004 || R1 has written a message about the ping",
   "web PC1 SRV"
  ],
  "given": [
   "PC1",
   "SRV",
   "ATT"
  ],
  "note": "The router compares each packet with known patterns. Pings towards the server are thrown away, and a message is written. The web page still works.",
  "try": "Take \"event-action deny-packet-inline\" out of signature 2004. The ping works again, but the message is still written. That is detection without prevention.",
  "viva": [
   "What is the difference between an IDS and an IPS?",
   "An IDS only reports an attack. An IPS stands in the path of the traffic and can stop it."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-session",
  "name": "Session hijacking: steal the cookie",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 130,
    "y": 130
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 130,
    "y": 400
   },
   {
    "n": "H1",
    "t": "hub",
    "x": 460,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 800,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "H1",
    "f0/1"
   ],
   [
    "ATT",
    "f0",
    "H1",
    "f0/2"
   ],
   [
    "H1",
    "f0/3",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.1.80 255.255.255.0",
     "account asha Lotus-88",
     "service https on                 ! the password and the cookie travel encrypted"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.66 255.255.255.0",
     "capture on"
    ]
   }
  ],
  "tests": [
   "signin PC1 SRV",
   "nohijack ATT PC1 SRV"
  ],
  "given": [
   "PC1",
   "ATT"
  ],
  "note": "After signing in, the browser shows a cookie with every page. Whoever has the cookie is the user. HTTPS hides it, HTTP doesn't.",
  "try": "Type \"service https off\" on SRV and \"signin 192.168.1.80 asha Lotus-88\" on PC1. Then type \"attack replay 192.168.1.80\" on ATT.",
  "viva": [
   "Why does the attacker not need the password?",
   "The server checks the password only once. After that, the cookie alone proves who you are."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-proxy",
  "name": "A proxy server",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 120,
    "y": 130
   },
   {
    "n": "PRX",
    "t": "server",
    "x": 120,
    "y": 400
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 370,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 640,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 890,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "PRX",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "PRX",
    "lines": [
     "ip 192.168.1.8 255.255.255.0 192.168.1.1",
     "dns 192.168.2.80",
     "service proxy on                 ! listen on port 8080",
     "proxy block games                ! don't open sites with this word"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip 192.168.1.10 255.255.255.0 192.168.1.1",
     "dns 192.168.2.80",
     "proxy 192.168.1.8 8080           ! ask the proxy for every page"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.2.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.2.80 255.255.255.0 192.168.2.1",
     "record www.college.in 192.168.2.80",
     "record www.games.in 192.168.2.80"
    ]
   }
  ],
  "tests": [
   "browse PC1 www.college.in",
   "novisitor SRV PC1",
   "visitor SRV PRX",
   "nobrowse PC1 www.games.in"
  ],
  "given": [
   "R1",
   "SRV"
  ],
  "note": "PC1 asks the proxy, and the proxy opens the page. The web server sees only the proxy. The proxy can also refuse a site, and it writes down who asked for what.",
  "try": "Type \"visitors\" on SRV and \"proxy log\" on PRX. Which of the two shows PC1?",
  "viva": [
   "A crime was done through a proxy. Where can investigators find the real address?",
   "In the log of the proxy. The web server has only the address of the proxy."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-twin",
  "name": "Evil twin: a false Wi-Fi network",
  "devs": [
   {
    "n": "Phone1",
    "t": "phone",
    "x": 560,
    "y": 420
   },
   {
    "n": "AP1",
    "t": "ap",
    "x": 330,
    "y": 330
   },
   {
    "n": "AP2",
    "t": "ap",
    "x": 710,
    "y": 330
   },
   {
    "n": "R1",
    "t": "router",
    "x": 130,
    "y": 160
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 890,
    "y": 160
   }
  ],
  "cables": [
   [
    "AP1",
    "g0",
    "R1",
    "g0/0"
   ],
   [
    "AP2",
    "g0",
    "ATT",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "AP1",
    "lines": [
     "dot11 ssid CAFE",
     " authentication open",
     " authentication key-management wpa version 2    ! WPA2",
     " wpa-psk ascii 0 monsoon2026",
     " guest-mode",
     "interface dot11radio 0",
     " encryption mode ciphers aes-ccm",
     " ssid CAFE",
     " channel 1",
     " no shutdown"
    ]
   },
   {
    "d": "AP2",
    "lines": [
     "dot11 ssid CAFE",
     " authentication open",
     " guest-mode",
     "interface dot11radio 0",
     " ssid CAFE",
     " channel 11",
     " no shutdown"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " no shutdown"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.1 255.255.255.0",
     "capture on"
    ]
   },
   {
    "d": "Phone1",
    "lines": [
     "ip 192.168.1.20 255.255.255.0 192.168.1.1",
     "wifi join CAFE monsoon2026"
    ]
   }
  ],
  "tests": [
   "wifi Phone1 AP1",
   "ping Phone1 R1",
   "has AP1 key-management wpa version 2 || AP1 uses WPA2"
  ],
  "given": [
   "AP2",
   "R1",
   "ATT",
   "Phone1"
  ],
  "note": "AP2 belongs to the attacker. It is closer to the phone and sends the same name. The phone knows CAFE as a network with WPA2, so it doesn't take the open copy.",
  "try": "Remove WPA2 from AP1 with \"no authentication key-management\", and type \"wifi join CAFE\" on the phone. Which access point does it choose?",
  "viva": [
   "How does WPA2 help against an evil twin?",
   "The false access point doesn't know the password, so it can't finish the handshake. A phone also refuses an open network where it expects a protected one."
  ],
  "group": "Network security"
 },
 {
  "id": "sec-depth",
  "name": "Defence in depth: a safe college network",
  "devs": [
   {
    "n": "PC1",
    "t": "pc",
    "x": 110,
    "y": 120
   },
   {
    "n": "ATT",
    "t": "attacker",
    "x": 110,
    "y": 410
   },
   {
    "n": "S1",
    "t": "switch",
    "x": 370,
    "y": 260
   },
   {
    "n": "R1",
    "t": "router",
    "x": 640,
    "y": 260
   },
   {
    "n": "SRV",
    "t": "server",
    "x": 900,
    "y": 260
   }
  ],
  "cables": [
   [
    "PC1",
    "f0",
    "S1",
    "f0/1"
   ],
   [
    "ATT",
    "f0",
    "S1",
    "f0/2"
   ],
   [
    "S1",
    "g0/1",
    "R1",
    "g0/0"
   ],
   [
    "R1",
    "g0/1",
    "SRV",
    "f0"
   ]
  ],
  "blocks": [
   {
    "d": "S1",
    "lines": [
     "ip dhcp snooping",
     "ip dhcp snooping vlan 1",
     "ip arp inspection vlan 1                       ! against ARP spoofing",
     "interface range f0/1 - 2",
     " switchport mode access",
     " switchport port-security                      ! against MAC flooding",
     " switchport port-security maximum 2",
     "interface g0/1",
     " ip dhcp snooping trust                        ! against false DHCP servers",
     " ip arp inspection trust"
    ]
   },
   {
    "d": "R1",
    "lines": [
     "hostname R1",
     "ip domain-name college.local",
     "crypto key generate rsa                        ! SSH, not Telnet",
     "username admin secret Mango-Rain-72",
     "login block-for 120 attempts 3 within 60       ! against guessing",
     "ip dhcp excluded-address 192.168.1.1 192.168.1.10",
     "ip dhcp pool LAN",
     " network 192.168.1.0 255.255.255.0",
     " default-router 192.168.1.1",
     "interface g0/0",
     " ip address 192.168.1.1 255.255.255.0",
     " ip access-group STAFF in",
     " ip verify unicast source reachable-via rx     ! against false senders",
     " no shutdown",
     "interface g0/1",
     " ip address 192.168.3.1 255.255.255.0",
     " no shutdown",
     "ip access-list extended STAFF",
     " permit udp any any eq 67                      ! DHCP",
     " permit icmp any any",
     " permit tcp any host 192.168.3.80 eq 80        ! the web page",
     " permit tcp any host 192.168.1.1 eq 22         ! SSH to the router",
     " deny ip any any log                           ! the rest is stopped and reported",
     "logging host 192.168.3.80",
     "line vty 0 4",
     " login local",
     " transport input ssh"
    ]
   },
   {
    "d": "SRV",
    "lines": [
     "ip 192.168.3.80 255.255.255.0 192.168.3.1",
     "service telnet on",
     "service syslog on"
    ]
   },
   {
    "d": "PC1",
    "lines": [
     "ip dhcp"
    ]
   },
   {
    "d": "ATT",
    "lines": [
     "ip 192.168.1.66 255.255.255.0 192.168.1.1",
     "capture on",
     "attack arpspoof 192.168.1.11 192.168.1.1",
     "attack macflood"
    ]
   }
  ],
  "tests": [
   "dhcp PC1 192.168.1.0/24",
   "web PC1 SRV",
   "login PC1 R1 admin Mango-Rain-72",
   "nomitm ATT PC1 SRV",
   "nospoof ATT 192.168.3.80 SRV",
   "notcp PC1 SRV 23",
   "logged SRV denied tcp || SRV has the messages of R1",
   "nofull S1"
  ],
  "given": [
   "SRV",
   "PC1",
   "ATT"
  ],
  "note": "No single protection is enough. The switch checks ports, DHCP and ARP. The router checks sources, logins and what may reach the server, and it reports to a log server.",
  "try": "Plant a fault, or take one protection away and find out which attack works now.",
  "viva": [
   "What does defence in depth mean?",
   "Several layers of protection. If one fails or is badly set up, the next one still stops the attack."
  ],
  "group": "Network security"
 }
];
