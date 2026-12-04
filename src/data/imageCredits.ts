/**
 * Real photos sourced from Wikimedia Commons / NASA replace the original
 * illustrations for historical rooms and inventions. Fictional scenarios keep
 * their SVG illustration, since no real photo of an imagined future can exist.
 * `ext` tells Image.tsx which file extension to load; `credit` is shown on
 * the sitewide photo-credits page to satisfy CC-BY / CC-BY-SA attribution.
 */
export interface ImageCredit {
  ext: 'jpg' | 'svg';
  title: string;
  author: string;
  license: string;
  sourceUrl: string;
  note?: string;
}

export const IMAGE_CREDITS: Record<string, ImageCredit> = {
  'room-technology': {
    ext: 'jpg', title: 'Datacenter Server Racks', author: 'Carl Lender', license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg',
  },
  iphone: {
    ext: 'jpg', title: 'First iPhone, Macworld 2007', author: 'ArnoldReinhold', license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:First_iPhone_Macworld_2007_DSCF1286.agr.jpg',
  },
  alexnet: {
    ext: 'jpg', title: 'Geoffrey E. Hinton, 2024 Nobel Prize Laureate in Physics', author: 'Wikimedia Commons contributor (see file page)', license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Geoffrey_E._Hinton,_2024_Nobel_Prize_Laureate_in_Physics_(cropped1).jpg',
    note: 'Portrait of Geoffrey Hinton, one of AlexNet’s creators, rather than the software itself.',
  },
  chatgpt: {
    ext: 'jpg', title: 'Sam Altman speaking at TED', author: 'Wikimedia Commons contributor (see file page)', license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sam_Altman_speaking_at_TED.jpg',
    note: 'Portrait of OpenAI’s CEO, since no free photo of ChatGPT itself exists.',
  },
  'room-medicine': {
    ext: 'jpg', title: 'DNA sequencing', author: 'Linda Bartlett, National Cancer Institute', license: 'Public domain (U.S. federal government work)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:DNA_sequencing.jpg',
  },
  crispr: {
    ext: 'jpg', title: 'Emmanuelle Charpentier and Jennifer Doudna', author: 'Bianca Fioretti (Hallbauer & Fioretti); Duncan.Hull / The Royal Society', license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Emmanuelle_Charpentier_and_Jennifer_Doudna.jpg',
  },
  mrna: {
    ext: 'jpg', title: 'Pfizer-BioNTech COVID-19 vaccine (2020) D', author: 'Lisa Ferdinando, U.S. Department of Defense', license: 'Public domain (U.S. federal government work)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pfizer-BioNTech_COVID-19_vaccine_(2020)_D.jpg',
  },
  polio: {
    ext: 'jpg', title: 'Marking fingers of children who received polio vaccine', author: 'Heather Scobie / CDC Global', license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marking_figures_of_children_who_received_polio_vaccine_(34332436140).jpg',
  },
  casgevy: {
    ext: 'jpg', title: 'Sickle Cell Anemia (peripheral blood smear)', author: 'Ed Uthman', license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Sickle_Cell_Anemia_(5610746554).jpg',
    note: 'A microscope photo of the disease Casgevy treats, not of the treatment itself.',
  },
  malala: {
    ext: 'jpg', title: 'Malala Yousafzai and Kailash Satyarthi', author: 'Bair175', license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Malala_Yousafzai_and_Kailash_Satyarthi.jpg',
  },
  sdgs: {
    ext: 'svg', title: 'Sustainable Development Goals logo', author: 'United Nations', license: 'CC0 1.0 (public domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:SustainableDevelopmentGoalsLogoAlone.svg',
  },
  'room-space': {
    ext: 'jpg', title: 'Orion Nebula — Hubble 2006 mosaic', author: 'NASA, ESA, M. Robberto (STScI/ESA) and the Hubble Orion Treasury Project Team', license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg',
  },
  curiosity: {
    ext: 'jpg', title: 'Mars Curiosity Rover self-portrait', author: 'NASA/JPL-Caltech/MSSS', license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:PIA24543-MarsCuriosityRover-SelfPortrait-20210316.jpg',
  },
  blackhole: {
    ext: 'jpg', title: 'Black hole — Messier 87', author: 'Event Horizon Telescope Collaboration', license: 'CC BY 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Black_hole_-_Messier_87.jpg',
  },
  jwst: {
    ext: 'jpg', title: "JWST's Golden Mirror Revealed", author: 'Chris Gunn, NASA Goddard Space Flight Center', license: 'Public domain / CC BY 2.0',
    sourceUrl: "https://commons.wikimedia.org/wiki/File:JWST's_Golden_Mirror_Revealed_(26629435941).jpg",
  },
  artemis2: {
    ext: 'jpg', title: 'Artemis II crew portrait', author: 'Josh Valcarcel, NASA Johnson Space Center', license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Artemis_2_Crew_Portrait.jpg',
  },
  'room-environment': {
    ext: 'jpg', title: 'Renewable Energy on the Grid', author: 'Kenueone (via Pixabay)', license: 'CC0 1.0 (public domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Renewable_Energy_on_the_Grid.jpg',
  },
  paris: {
    ext: 'jpg', title: 'COP21 participants, 30 Nov 2015', author: 'Presidencia de la República Mexicana', license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:COP21_participants_-_30_Nov_2015_(23430273715).jpg',
  },
  hornsdale: {
    ext: 'jpg', title: 'Reid Gardner Battery Energy Storage System', author: 'Sig. Chiocciola', license: 'CC0 1.0 (public domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Reid_Gardner_BESS.jpg',
    note: 'No free photo of the actual Hornsdale Power Reserve was found; this shows an equivalent grid-scale lithium battery installation (Nevada, USA).',
  },
  fusion: {
    ext: 'jpg', title: "National Ignition Facility's target chamber", author: 'Philip Saltonstall, Lawrence Livermore National Security, LLC', license: 'CC BY-SA 3.0',
    sourceUrl: "https://commons.wikimedia.org/wiki/File:National_Ignition_Facility's_target_chamber.jpg",
  },
  highseas: {
    ext: 'jpg', title: 'Wave, open sea', author: 'Unknown (public-domain-image.com, via Commons user Fæ)', license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wave_open_sea.jpg',
    note: 'A generic open-sea photo: no free photo of the treaty’s signing was found.',
  },
  'room-transport': {
    ext: 'jpg', title: 'Electric car charging station', author: 'Fortunate4now', license: 'CC0 1.0 (public domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Electric_car_charging_station.jpg',
  },
  roadster: {
    ext: 'jpg', title: '2008 Tesla Roadster, Petersen Automotive Museum', author: 'TaurusEmerald', license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:2008_Tesla_Roadster_Petersen_Automotive_Museum.jpg',
  },
  falcon: {
    ext: 'jpg', title: 'CRS-8 first stage landing', author: 'SpaceX Photos', license: 'CC0 1.0 (public domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:CRS-8_first_stage_landing_(25787998624).jpg',
  },
  gotthard: {
    ext: 'jpg', title: 'Gotthard Base Tunnel, 2016', author: 'Zacharie Grossen', license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gotthard_2016.jpg',
  },
  solarimpulse: {
    ext: 'jpg', title: 'Solar Impulse 2, pilot Bertrand Piccard, Payerne, November 2014', author: 'Milko Vuille', license: 'CC BY-SA 4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Solar_Impulse_SI2_pilote_Bertrand_Piccard_Payerne_November_2014.jpg',
  },
  'room-society': {
    ext: 'jpg', title: 'Classroom with children and library', author: 'pxhere.com (via Commons user Rafandalucia)', license: 'CC0 1.0 (public domain)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Room-education-classroom-children-library-students-1237486.jpg',
  },
  khan: {
    ext: 'jpg', title: 'Salman Khan, TED 2011', author: 'Steve Jurvetson', license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Salman_Khan_TED_2011.jpg',
  },
  raspberry: {
    ext: 'jpg', title: 'Raspberry Pi board, TransferSummit 2011', author: 'Paul Downey', license: 'CC BY 2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Raspberry_Pi_board_at_TransferSummit_2011_cropped.jpg',
  },
};

export const getImageExt = (id: string): 'jpg' | 'svg' => IMAGE_CREDITS[id]?.ext ?? 'svg';
