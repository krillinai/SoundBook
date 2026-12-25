const catalog = require('./catalog.json');

const featured = [
  'W05', 'C18', 'P05', 'U10', 'K023', 'H001', 'B004', 'I05', 'U25', 'V002',
  'H101', 'K006', 'F003', 'S021', 'M005', 'D011', 'Y014', 'X073', 'X024', 'U39',
  'P01', 'L008', 'X001', 'H008', 'I03', 'F001', 'S004', 'Y035', 'Y040', 'Y093'
];

// Scene membership is independent of the single acoustic category of each clip.
const category = name => catalog.filter(d => d.category === name).map(d => d.id);
const scenes = {
  'Product demo': [
    ...category('Switches'), ...category('Keyboard'), 'M005', 'H001', 'H177', 'L002', 'L008',
    'U04', 'U05', 'U06', 'U08', 'U10', 'U11', 'U12', 'U13', 'U20', 'U22', 'U23', 'U25',
    'U39', 'U40', 'U41', 'U42', 'U44', 'U46', 'U47', 'U48', 'U49', 'U52', 'U69', 'U71',
    'U72', 'U73', 'U77', 'U78', 'N002', 'N004', 'N005', 'P05', 'P11', 'T011'
  ],
  'Text reveal': [
    ...category('Keyboard'), ...category('Pops'), 'U05', 'U39', 'U42', 'U44', 'U64', 'U65',
    'U67', 'U68', 'C18', 'C19', 'V002', 'V003', 'V013', 'X076', 'X077', 'Y097', 'Y098'
  ],
  'Transitions': [
    ...category('Whooshes'), 'B004', 'B005', 'B009', 'B010', 'F001', 'F003', 'H001', 'H006',
    'H008', 'D001', 'D011', 'U39', 'U40', 'U41', 'U46', 'U48', 'U49', 'S008', 'S010', 'X073'
  ],
  'Charts': [
    ...catalog.filter(d => d.label.startsWith('Coins ')).map(d => d.id),
    'I05', 'U05', 'U10', 'U77', 'U78', 'C18', 'C19', 'P05', 'P11', 'X001', 'X024', 'Y026',
    'Y049', 'Y097', 'Y098', 'Y099', 'Y100'
  ],
  'Alerts': [
    'U10', 'U11', 'U12', 'U13', 'U20', 'U22', 'U23', 'U25', 'U60', 'U62', 'U63',
    'T002', 'T003', 'T004', 'T011', 'X001', 'Z001', 'Z002', 'Z003', 'P01', 'P03', 'H177'
  ],
  'Documents': [...category('Paper'), ...category('Keyboard'), 'H001', 'U69', 'U71', 'U72', 'U73'],
  'Tech intro': [
    ...category('Sci-Fi'), ...category('Engines'), 'M005', 'T002', 'T003', 'T004', 'C06', 'S030',
    'V002', 'W05', 'A001', 'Y001', 'Y002', 'Y003', 'X046', 'X047', 'Z018', 'Z019', 'Z020'
  ],
  'Action': [
    ...category('Impacts'), ...category('Explosions'), ...category('Whooshes'),
    'S031', 'S034', 'S036', 'S037', 'S038', 'S039', 'S040', 'X073', 'Y093', 'D001', 'L006'
  ],
  'Daily life': [
    ...category('Objects'), ...category('Doors'), ...category('Devices'), ...category('Footsteps'),
    ...category('Mechanical'), 'C06', 'C09', 'Y092', 'X024', 'X025', 'X026', 'Y024', 'Y025', 'Y026'
  ],
  'Backgrounds': [
    ...category('Ambience'), ...category('Weather'), 'S004', 'S012', 'S013', 'S015', 'S050', 'S051',
    'S052', 'S059', 'S062', 'S063', 'S068', 'Y036', 'Y038', 'Z007', 'Z008', 'Z009', 'Z012',
    'Z013', 'Z014', 'Z015', 'Z016', 'Z022', 'Z024', 'Z025'
  ]
};

module.exports = {featured, scenes};
