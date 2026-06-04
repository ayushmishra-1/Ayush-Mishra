/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, Menu, X, ArrowRight, Shield, Award, Users, 
  MapPin, Calendar, Flame, Trophy, HelpCircle, 
  ChevronDown, ChevronUp, Star, Phone, Mail, 
  ChevronRight, Info, CheckCircle, ExternalLink 
} from 'lucide-react';

// ==========================================
// TYPE DEFINITIONS FOR CODE STABILITY
// ==========================================
interface PlayerStatsRow {
  matches: number;
  runs: number;
  wickets: number;
  average: number;
  strikeRate: number;
}

interface PlayerStats {
  test: PlayerStatsRow;
  odi: PlayerStatsRow;
  t20i: PlayerStatsRow;
}

interface Player {
  id: number;
  name: string;
  fullName: string;
  initials: string;
  country: string;
  flag: string;
  role: string;
  battingStyle: string;
  bowlingStyle: string;
  dob: string;
  hometown: string;
  internationalDebut: string;
  overview: string;
  achievements: string[];
  summaryStats: {
    matches: number;
    runs: number;
    wickets: number;
    average: number;
  };
  stats: PlayerStats;
}

interface CricketRule {
  id: number;
  title: string;
  description: string;
}

interface Match {
  id: number;
  teamA: string;
  flagA: string;
  teamB: string;
  flagB: string;
  format: 'Test' | 'ODI' | 'T20';
  venue: string;
  date: string;
  status: 'Upcoming' | 'Live' | 'Completed';
  result?: string;
}

interface RankingItem {
  rank: number;
  name: string;
  country: string;
  flag: string;
  rating: number;
  format: string;
}

// ==========================================
// STATIC DATASETS 
// ==========================================
const PLAYERS_DATA: Player[] = [
  {
    id: 1,
    name: "Virat Kohli",
    fullName: "Virat Kohli",
    initials: "VK",
    country: "India",
    flag: "🇮🇳",
    role: "Batsman",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm medium",
    dob: "November 5, 1988",
    hometown: "Delhi, India",
    internationalDebut: "August 18, 2008 vs Sri Lanka",
    overview: "Virat Kohli is globally regarded as one of the greatest modern batsmen. He is known for his outstanding runs chasing ability, intense passion on the field, and unmatched physical fitness. Kohli guided India to major red-ball achievements during his tenure as test captain.",
    achievements: [
      "Fastest to reach 13,000 runs in One Day International Cricket",
      "Named ICC Male Cricketer of the Decade (2011–2020)",
      "Set the record for the most centuries in ODI format history (50 centuries)"
    ],
    summaryStats: { matches: 113, runs: 8848, wickets: 0, average: 49.15 },
    stats: {
      test: { matches: 113, runs: 8848, wickets: 0, average: 49.15, strikeRate: 55.44 },
      odi: { matches: 295, runs: 13886, wickets: 5, average: 58.01, strikeRate: 93.54 },
      t20i: { matches: 125, runs: 4188, wickets: 4, average: 48.69, strikeRate: 137.04 }
    }
  },
  {
    id: 2,
    name: "Rohit Sharma",
    fullName: "Rohit Gurunath Sharma",
    initials: "RS",
    country: "India",
    flag: "🇮🇳",
    role: "Batsman / Captain",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    dob: "April 30, 1987",
    hometown: "Nagpur, Maharashtra, India",
    internationalDebut: "June 23, 2007 vs Ireland",
    overview: "Rohit Sharma is the elegant captain of the Indian cricket team, famous for his effortless timing and devastating pull shots. As an opener, he holds world records that seem impossible to break. His tactical instincts have led India and IPL franchises to historic trophies.",
    achievements: [
      "Only player to score three double centuries in One Day Internationals",
      "Holds the highest individual score in an ODI match (264 runs against Sri Lanka)",
      "Led India to victory in the ICC Men's T20 World Cup 2024"
    ],
    summaryStats: { matches: 265, runs: 10860, wickets: 12, average: 49.12 },
    stats: {
      test: { matches: 59, runs: 4137, wickets: 2, average: 43.54, strikeRate: 56.40 },
      odi: { matches: 265, runs: 10860, wickets: 9, average: 49.12, strikeRate: 92.43 },
      t20i: { matches: 159, runs: 4231, wickets: 1, average: 32.05, strikeRate: 140.89 }
    }
  },
  {
    id: 3,
    name: "Jasprit Bumrah",
    fullName: "Jasprit Jasbirsingh Bumrah",
    initials: "JB",
    country: "India",
    flag: "🇮🇳",
    role: "Bowler",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm fast-medium",
    dob: "December 6, 1993",
    hometown: "Ahmedabad, Gujarat, India",
    internationalDebut: "January 23, 2016 vs Australia",
    overview: "Jasprit Bumrah is a world-class fast bowler famous for his unique hyperextended release and deadly accurate yorkers. He can swing, seam, and deliver slower balls with identical arm speed. Bumrah is widely considered India's ultimate weapon across all three sport formats.",
    achievements: [
      "Reached the Number 1 spot in all three formats of ICC Bowling Rankings",
      "Elected Player of the Tournament in the 2024 ICC T20 World Cup",
      "Fastest Indian pacer to secure 150 wickets in Test match cricket"
    ],
    summaryStats: { matches: 36, runs: 280, wickets: 159, average: 20.69 },
    stats: {
      test: { matches: 36, runs: 280, wickets: 159, average: 20.69, strikeRate: 45.22 },
      odi: { matches: 89, runs: 79, wickets: 149, average: 23.55, strikeRate: 5.01 },
      t20i: { matches: 70, runs: 26, wickets: 89, average: 17.74, strikeRate: 6.27 }
    }
  },
  {
    id: 4,
    name: "Ben Stokes",
    fullName: "Benjamin Andrew Stokes",
    initials: "BS",
    country: "England",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    role: "All-Rounder",
    battingStyle: "Left-hand bat",
    bowlingStyle: "Right-arm fast-medium",
    dob: "June 4, 1991",
    hometown: "Christchurch, New Zealand (representing ENG)",
    internationalDebut: "August 25, 2011 vs Ireland",
    overview: "Ben Stokes is a legendary English match-winner and red-ball captain. Known for playing miraculous knocks under maximum pressure, Stokes is a physical powerhouse with batting, bowling, and spectacular fielding skills that define modern cricket greatness.",
    achievements: [
      "Inspirational architect of England's 2019 ICC ODI World Cup Final triumph",
      "Played the unforgettable 'Headingley Heroics' knock of 135* in the 2019 Ashes",
      "Revolutionized Test cricket with the high-tempo 'Bazball' Captaincy approach"
    ],
    summaryStats: { matches: 105, runs: 6545, wickets: 203, average: 35.18 },
    stats: {
      test: { matches: 105, runs: 6545, wickets: 203, average: 35.18, strikeRate: 59.20 },
      odi: { matches: 114, runs: 3463, wickets: 74, average: 40.26, strikeRate: 96.48 },
      t20i: { matches: 43, runs: 585, wickets: 26, average: 21.66, strikeRate: 128.00 }
    }
  },
  {
    id: 5,
    name: "Joe Root",
    fullName: "Joseph Edward Root",
    initials: "JR",
    country: "England",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    role: "Batsman",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    dob: "December 30, 1990",
    hometown: "Sheffield, Yorkshire, England",
    internationalDebut: "December 13, 2012 vs India",
    overview: "Joe Root is a modern master of defensive and sweep-shot execution. Root belongs to the prestigious 'Fab Four' group of active batsmen. His capability to rotate strike effortlessly and accumulate hundreds in all conditions makes him the backbone of England's lineup.",
    achievements: [
      "Surpassed 12,000 runs in Test matches to become England's leading batsman",
      "Achieved a record 34 Test centuries representing England",
      "Won the prestigious ICC Men's Test Cricketer of the Year in 2021"
    ],
    summaryStats: { matches: 146, runs: 12402, wickets: 70, average: 51.03 },
    stats: {
      test: { matches: 146, runs: 12402, wickets: 70, average: 51.03, strikeRate: 56.80 },
      odi: { matches: 171, runs: 6522, wickets: 26, average: 47.60, strikeRate: 86.63 },
      t20i: { matches: 32, runs: 893, wickets: 6, average: 35.72, strikeRate: 126.30 }
    }
  },
  {
    id: 6,
    name: "Babar Azam",
    fullName: "Mohammad Babar Azam",
    initials: "BA",
    country: "Pakistan",
    flag: "🇵🇰",
    role: "Batsman",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    dob: "October 15, 1994",
    hometown: "Lahore, Punjab, Pakistan",
    internationalDebut: "May 31, 2015 vs Zimbabwe",
    overview: "Babar Azam is Pakistan's premier run-scorer, nationally celebrated for his textbook cover drives and elegant stroke play. He spent long stretches at the top spot of international limited-overs batting tables, defining consistency through sound, flawless technical fundamentals.",
    achievements: [
      "Awarded the Sir Garfield Sobers Trophy for ICC Cricketer of the Year",
      "Fastest batsman to score 5,000 ODI runs, doing so in just 97 innings",
      "Led Pakistan to the final of the ICC Men's T20 World Cup 2022"
    ],
    summaryStats: { matches: 117, runs: 5729, wickets: 0, average: 56.72 },
    stats: {
      test: { matches: 54, runs: 3962, wickets: 2, average: 45.54, strikeRate: 54.30 },
      odi: { matches: 117, runs: 5729, wickets: 0, average: 56.72, strikeRate: 88.75 },
      t20i: { matches: 123, runs: 4145, wickets: 0, average: 41.03, strikeRate: 129.08 }
    }
  },
  {
    id: 7,
    name: "Shaheen Afridi",
    fullName: "Shaheen Shah Afridi",
    initials: "SA",
    country: "Pakistan",
    flag: "🇵🇰",
    role: "Bowler",
    battingStyle: "Left-hand bat",
    bowlingStyle: "Left-arm fast",
    dob: "April 6, 2000",
    hometown: "Landi Kotal, Khyber Pakhtunkhwa, Pakistan",
    internationalDebut: "April 3, 2018 vs West Indies",
    overview: "Shaheen Afridi is a terrifying left-arm speedster famous for extracting swift swing with the brand new ball in the opening over. Standing 6ft 6in tall, his high release angle combined with extreme velocity makes him a target bowler who tears through top order batsmen globally.",
    achievements: [
      "First Pakistani to win the ICC Men's Cricketer of the Year (2021) award",
      "Youngest captain to lead a team to successive PSL championships",
      "Sensational strike rate with early wickets in world tournament matches"
    ],
    summaryStats: { matches: 31, runs: 195, wickets: 115, average: 26.07 },
    stats: {
      test: { matches: 31, runs: 195, wickets: 115, average: 26.07, strikeRate: 49.33 },
      odi: { matches: 53, runs: 156, wickets: 104, average: 23.34, strikeRate: 5.54 },
      t20i: { matches: 66, runs: 98, wickets: 91, average: 20.37, strikeRate: 7.72 }
    }
  },
  {
    id: 8,
    name: "Steve Smith",
    fullName: "Steven Peter Devereux Smith",
    initials: "SS",
    country: "Australia",
    flag: "🇦🇺",
    role: "Batsman",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm leg spin",
    dob: "June 2, 1989",
    hometown: "Sydney, New South Wales, Australia",
    internationalDebut: "February 5, 2010 vs Pakistan",
    overview: "Steve Smith is a run-scoring genius celebrated for his unorthodox technique, fidgety hand gestures, and incredible hand-eye coordination. Initially picking up international caps as a leg-spinner, he evolved into Australia's primary anchor and a modern red-ball marvel.",
    achievements: [
      "Maintained the third-highest career Test batting average in history",
      "Voted ICC Test Cricketer of the Decade (2011–2020)",
      "Scored 774 runs in the 2019 legendary Ashes Series in England"
    ],
    summaryStats: { matches: 109, runs: 9685, wickets: 19, average: 56.97 },
    stats: {
      test: { matches: 109, runs: 9685, wickets: 19, average: 56.97, strikeRate: 53.60 },
      odi: { matches: 155, runs: 5394, wickets: 28, average: 43.50, strikeRate: 87.41 },
      t20i: { matches: 67, runs: 1094, wickets: 17, average: 25.44, strikeRate: 125.10 }
    }
  },
  {
    id: 9,
    name: "Pat Cummins",
    fullName: "Patrick James Cummins",
    initials: "PC",
    country: "Australia",
    flag: "🇦🇺",
    role: "Bowler / Captain",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm fast",
    dob: "May 8, 1993",
    hometown: "Westmead, Sydney, Australia",
    internationalDebut: "October 13, 2011 vs South Africa",
    overview: "Pat Cummins is an elite leader, outstanding fast bowler, and resilient lower-order batsman. Cummins has commanded the legendary Australian test squad with exceptional levelheadedness, displaying unmatched sporting character and delivering crucial clutch spells.",
    achievements: [
      "Led Australia to the ICC World Test Championship and ODI World Cup double in 2023",
      "Won the Sir Garfield Sobers Trophy for Men's Cricketer of the Year (2023)",
      "Retained the Ashes both in England and on Australian soil as captain"
    ],
    summaryStats: { matches: 62, runs: 1290, wickets: 269, average: 22.53 },
    stats: {
      test: { matches: 62, runs: 1290, wickets: 269, average: 22.53, strikeRate: 46.80 },
      odi: { matches: 88, runs: 420, wickets: 141, average: 28.51, strikeRate: 5.25 },
      t20i: { matches: 57, runs: 179, wickets: 66, average: 21.05, strikeRate: 7.40 }
    }
  },
  {
    id: 10,
    name: "Kane Williamson",
    fullName: "Kane Stuart Williamson",
    initials: "KW",
    country: "New Zealand",
    flag: "🇳🇿",
    role: "Batsman",
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    dob: "August 8, 1990",
    hometown: "Tauranga, Bay of Plenty, New Zealand",
    internationalDebut: "August 10, 2010 vs India",
    overview: "Kane Williamson is New Zealand's calm mastermind of classical stroke execution. Known for playing with soft hands and late angles, his demeanor and defensive skill make him a beloved figure. He led the Black Caps to their historic inaugural World Test Championship title.",
    achievements: [
      "Led New Zealand to win the inaugural ICC World Test Championship in 2021",
      "Awarded Player of the Tournament at the dramatic 2019 ICC World Cup",
      "New Zealand's leading test run scorer with the highest number of test centuries"
    ],
    summaryStats: { matches: 100, runs: 8743, wickets: 30, average: 54.98 },
    stats: {
      test: { matches: 100, runs: 8743, wickets: 30, average: 54.98, strikeRate: 51.20 },
      odi: { matches: 165, runs: 6811, wickets: 37, average: 48.65, strikeRate: 81.30 },
      t20i: { matches: 93, runs: 2575, wickets: 6, average: 33.44, strikeRate: 123.00 }
    }
  }
];

const CRICKET_RULES: CricketRule[] = [
  {
    id: 1,
    title: "The Objective of the Game",
    description: "Cricket is played between two teams of 11 players each. The objective is to score more runs than the opposing team. One team bats to set a score, while the other bowls and fields to limit matches or dismissals, and then attempts to chase down the target in their own batting innings."
  },
  {
    id: 2,
    title: "Teams and Players",
    description: "Each match involves two squads of 11 active players. A squad typically consists of specialist batsmen, fast and spin bowlers, all-rounders (skilled in both), and a single dedicated wicket-keeper placed behind the batsman's stumps to catch missed balls."
  },
  {
    id: 3,
    title: "The Cricket Pitch and Ground",
    description: "The game takes place on an oval grass field. At the absolute center is a carefully prepared 22-yard clay-and-turf strip known as the Pitch. Two sets of wooden stumps, containing three vertical ground stumps and two loose top crossbars called bails, denote each end of this strip."
  },
  {
    id: 4,
    title: "Batting Rules",
    description: "Two batsmen are on the pitch at any single time. They wear pads and protectors. One faces the active bowler (striker) while the other stays at the non-striker bowler's crease. When hitting a ball into open field space, they alternate ends to record runs."
  },
  {
    id: 5,
    title: "Bowling Rules",
    description: "Bowlers must deliver the ball with a high, straight-arm action strictly without bending the elbow (which is penalized as a throw). A set of six legal deliveries bowled from one end of the pitch constitutes an 'Over', after which another bowler starts from the opposite end."
  },
  {
    id: 6,
    title: "Fielding and Catching",
    description: "Aside from the bowler and wicket-keeper, 9 fielders occupy strategic spots chosen by the captain. Fielders strive to prevent batted runs, catch hit balls cleanly down out of the air to trigger dismissals, and swiftly throw the ball back to the stumps to secure a run-out."
  },
  {
    id: 7,
    title: "Dismissal Methods (Wickets)",
    description: "There are primary ways to get a batsman out: 'Bowled' (ball passes bat and breaks stumps), 'Caught' (fielder catches hit ball before it bounces), 'LBW' (ball hits pad in front of stumps when it would have targeted them), 'Run Out' (stumps broken while batsmen are outside crease lines), and 'Stumped' (wickets broken by keeper during a missed shot)."
  },
  {
    id: 8,
    title: "Scoring Runs",
    description: "Runs can be scored physically by running between the wickets, or immediately by hitting boundaries. If the ball bounces and rolls across the field boundary ropes, it awards four runs. If the ball is hit straight over the boundary rope in the air without touching grass, it awards six runs."
  },
  {
    id: 9,
    title: "Extras (Special Runs)",
    description: "Runs awarded without a direct bat hit. These include: 'Wides' (delivered out of reasonable reach), 'No Balls' (foot crossing lines or height dangers), 'Byes' (striker misses ball, runs are taken), and 'Leg Byes' (ball glances off the body or pad instead of the willow bat)."
  },
  {
    id: 10,
    title: "Overs and Innings",
    description: "An innings is the team's entire batting turn, which terminates when 10 batsmen are dismissed, or the maximum allocated over count expires. Matches are timed or limited to standard match styles: T20 limits overs to 20 per side, One Day Internationals (ODI) have 50 overs, and Test Match cricket lasts 5 days with unlimited overs."
  },
  {
    id: 11,
    title: "DRS — Decision Review System",
    description: "Technology designed to double-check the decisions of on-field umpires. It employs slow-motion cameras, ball-tracking physics simulation ('Hawk-Eye') to assess leg-before-wicket hits, sound sensors ('UltraEdge') for bat edges, and thermal heat captures ('Hot Spot') to isolate contact."
  },
  {
    id: 12,
    title: "The Role of the Umpire",
    description: "Two active on-field officials direct the match, signaling boundaries, calling fouls (wides, no-balls), and ruling on out appeals. They operate alongside a Third/TV Umpire who inspects digital replays, and a Match Referee who maintains disciplinary standards on player behaviors."
  }
];

const MATCHES_DATA: Match[] = [
  {
    id: 1,
    teamA: "India",
    flagA: "🇮🇳",
    teamB: "Australia",
    flagB: "🇦🇺",
    format: "Test",
    venue: "Melbourne Cricket Ground, Melbourne",
    date: "June 20, 2026",
    status: "Upcoming"
  },
  {
    id: 2,
    teamA: "England",
    flagA: "🏴",
    teamB: "Pakistan",
    flagB: "🇵🇰",
    format: "T20",
    venue: "Lord's Cricket Ground, London",
    date: "Live Match Now",
    status: "Live"
  },
  {
    id: 3,
    teamA: "New Zealand",
    flagA: "🇳🇿",
    teamB: "South Africa",
    flagB: "🇿🇦",
    format: "ODI",
    venue: "Eden Park, Auckland",
    date: "May 15, 2026",
    status: "Completed",
    result: "New Zealand won by 4 wickets"
  },
  {
    id: 4,
    teamA: "India",
    flagA: "🇮🇳",
    teamB: "Pakistan",
    flagB: "🇵🇰",
    format: "T20",
    venue: "Nassau County Stadium, New York",
    date: "June 1, 2026",
    status: "Completed",
    result: "India won by 6 runs"
  },
  {
    id: 5,
    teamA: "Australia",
    flagA: "🇦🇺",
    teamB: "England",
    flagB: "🏴",
    format: "ODI",
    venue: "Sydney Cricket Ground, Sydney",
    date: "June 18, 2026",
    status: "Upcoming"
  },
  {
    id: 6,
    teamA: "West Indies",
    flagA: "🌴",
    teamB: "Bangladesh",
    flagB: "🇧🇩",
    format: "T20",
    venue: "Kensington Oval, Bridgetown",
    date: "July 4, 2026",
    status: "Upcoming"
  }
];

const RANKINGS_DATA = {
  batsmen: [
    { rank: 1, name: "Kane Williamson", country: "New Zealand", flag: "🇳🇿", rating: 864, format: "Test" },
    { rank: 2, name: "Joe Root", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", rating: 859, format: "Test" },
    { rank: 3, name: "Babar Azam", country: "Pakistan", flag: "🇵🇰", rating: 824, format: "ODI" },
    { rank: 4, name: "Suryakumar Yadav", country: "India", flag: "🇮🇳", rating: 805, format: "T20I" },
    { rank: 5, name: "Steve Smith", country: "Australia", flag: "🇦🇺", rating: 795, format: "Test" },
    { rank: 6, name: "Travis Head", country: "Australia", flag: "🇦🇺", rating: 784, format: "T20I" },
    { rank: 7, name: "Virat Kohli", country: "India", flag: "🇮🇳", rating: 765, format: "ODI" },
    { rank: 8, name: "Rohit Sharma", country: "India", flag: "🇮🇳", rating: 740, format: "ODI" }
  ],
  bowlers: [
    { rank: 1, name: "Jasprit Bumrah", country: "India", flag: "🇮🇳", rating: 847, format: "Test" },
    { rank: 2, name: "Pat Cummins", country: "Australia", flag: "🇦🇺", rating: 812, format: "Test" },
    { rank: 3, name: "Kagiso Rabada", country: "South Africa", flag: "🇿🇦", rating: 785, format: "Test" },
    { rank: 4, name: "Rashid Khan", country: "Afghanistan", flag: "🇦🇫", rating: 725, format: "T20I" },
    { rank: 5, name: "Josh Hazlewood", country: "Australia", flag: "🇦🇺", rating: 703, format: "ODI" },
    { rank: 6, name: "Shaheen Afridi", country: "Pakistan", flag: "🇵🇰", rating: 695, format: "ODI" },
    { rank: 7, name: "Wanindu Hasaranga", country: "Sri Lanka", flag: "🇱🇰", rating: 687, format: "T20I" },
    { rank: 8, name: "Mitchell Starc", country: "Australia", flag: "🇦🇺", rating: 668, format: "ODI" }
  ],
  allRounders: [
    { rank: 1, name: "Ravindra Jadeja", country: "India", flag: "🇮🇳", rating: 455, format: "Test" },
    { rank: 2, name: "Ben Stokes", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", rating: 340, format: "Test" },
    { rank: 3, name: "Shakib Al Hasan", country: "Bangladesh", flag: "🇧🇩", rating: 310, format: "ODI" },
    { rank: 4, name: "Sikandar Raza", country: "Zimbabwe", flag: "🇿🇼", rating: 288, format: "T20I" },
    { rank: 5, name: "Chris Woakes", country: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", rating: 268, format: "ODI" },
    { rank: 6, name: "Hardik Pandya", country: "India", flag: "🇮🇳", rating: 240, format: "T20I" },
    { rank: 7, name: "Axar Patel", country: "India", flag: "🇮🇳", rating: 220, format: "T20I" },
    { rank: 8, name: "Glenn Maxwell", country: "Australia", flag: "🇦🇺", rating: 215, format: "ODI" }
  ]
};

// ==========================================
// COMPONENT IMPLEMENTATION
// ==========================================
export default function App() {
  const [activeNavLink, setActiveNavLink] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(null);
  const [activeRankingTab, setActiveRankingTab] = useState<'batsmen' | 'bowlers' | 'allRounders'>('batsmen');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Scrollspy logic: update active link as user checks various coordinates
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'players', 'rules', 'matches', 'rankings', 'gallery', 'about'];
      const scrollPosition = window.scrollY + 140; // navigation padding offset
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveNavLink(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Modal background freeze: lock document scroll
  useEffect(() => {
    if (selectedPlayer) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedPlayer]);

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    setActiveNavLink(sectionId);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 80; // height of sticking banner
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // ==========================================
  // REAL-TIME SEARCH INDEX FILTERING
  // ==========================================
  const filteredPlayers = PLAYERS_DATA.filter(player => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      player.name.toLowerCase().includes(query) ||
      player.role.toLowerCase().includes(query) ||
      player.country.toLowerCase().includes(query) ||
      player.overview.toLowerCase().includes(query) ||
      player.battingStyle.toLowerCase().includes(query) ||
      player.bowlingStyle.toLowerCase().includes(query)
    );
  });

  const filteredRules = CRICKET_RULES.filter(rule => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      rule.title.toLowerCase().includes(query) ||
      rule.description.toLowerCase().includes(query)
    );
  });

  const hasSearchQuery = searchQuery.trim().length > 0;
  const anyResultsFound = filteredPlayers.length > 0 || filteredRules.length > 0;

  // Auto-expand first matching rule if search is active
  useEffect(() => {
    if (hasSearchQuery && filteredRules.length > 0) {
      setOpenAccordionIndex(filteredRules[0].id - 1);
    }
  }, [searchQuery, filteredRules.length]);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-pink-100 selection:text-pink-600">
      
      {/* INJECT INLINE STYLES FOR CORE TRANSITIONS AND PULSING ANIMATIONS */}
      <style>{`
        /* Webkit Scrollbars Custom Style */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #FFF5F9;
        }
        ::-webkit-scrollbar-thumb {
          background: #FF9ED2;
          border-radius: 6px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #E91E8C;
        }
        
        /* Keyframe Animations */
        @keyframes pulseDot {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(233, 30, 140, 0.7);
          }
          70% {
            transform: scale(1);
            box-shadow: 0 0 0 8px rgba(233, 30, 140, 0);
          }
          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(233, 30, 140, 0);
          }
        }
        
        .pulse-live {
          animation: pulseDot 2s infinite;
        }
        
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-modal-in {
          animation: modalFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes overlayFadeIn {
          from { opacity: 0; }
          to { opacity: 0.5; }
        }

        .animate-overlay {
          animation: overlayFadeIn 0.2s ease-out forwards;
        }
        
        /* Glassmorphism details */
        .glass-nav {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        /* Image/Card zoom utilities */
        .hover-lift {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(233, 30, 140, 0.16);
        }

        .gallery-zoom {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .gallery-zoom:hover {
          transform: scale(1.05);
        }
      `}</style>

      {/* ==========================================
          HEADER/NAVIGATION
          ========================================== */}
      <header className="fixed top-0 left-0 right-0 z-50 shadow-md transition-all duration-300 glass-nav" id="app-header">
        <div style={{ background: 'linear-gradient(135deg, #E91E8C 0%, #FF6EC7 100%)' }} className="px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            
            {/* Logo area */}
            <div 
              className="flex items-center space-x-2 cursor-pointer group"
              onClick={() => handleNavClick('home')}
              id="brand-logo"
            >
              <div className="bg-white p-1.5 rounded-full shadow-md transform group-hover:rotate-12 transition-transform">
                <span className="text-xl sm:text-2xl" role="img" aria-label="cricket">🏏</span>
              </div>
              <div>
                <span className="text-white font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight uppercase">
                  RPW <span style={{ color: '#FFF0F8' }}>Cricket</span>
                </span>
                <span className="block text-[9px] text-pink-100 font-semibold tracking-widest uppercase">Passion & Pitch</span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1" id="desktop-nav">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Players', id: 'players' },
                { label: 'Rules', id: 'rules' },
                { label: 'Matches', id: 'matches' },
                { label: 'Rankings', id: 'rankings' },
                { label: 'Gallery', id: 'gallery' },
                { label: 'About', id: 'about' }
              ].map((link) => {
                const isActive = activeNavLink === link.id;
                return (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all relative ${
                      isActive ? 'text-white font-bold' : 'text-pink-100 hover:text-white hover:bg-pink-600/30'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span 
                        className="absolute bottom-1 left-4 right-4 h-0.5 bg-white rounded-full transition-all"
                        id={`nav-active-bar-${link.id}`}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right-hand quick action */}
            <div className="hidden lg:flex items-center space-x-4">
              <a 
                href="#about"
                className="bg-white text-pink-600 hover:bg-pink-50 font-semibold px-4.5 py-2 rounded-full text-xs transition-colors shadow-sm uppercase tracking-wider"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('about');
                }}
              >
                Official Hub
              </a>
            </div>

            {/* Mobile / Tablet Hamburger toggle */}
            <div className="flex lg:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white hover:bg-pink-600/30 p-2 rounded-lg transition-colors focus:outline-none"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Canvas */}
        {mobileMenuOpen && (
          <div 
            className="lg:hidden absolute left-0 right-0 top-[64px] border-b border-pink-100/20 bg-white shadow-xl overflow-hidden transition-all duration-300"
            id="mobile-menu-dropdown"
          >
            <div className="px-4 py-3 space-y-1.5 bg-gradient-to-b from-white to-pink-50/50">
              {[
                { label: '🏏 Home Arena', id: 'home' },
                { label: '🌟 Star Players', id: 'players' },
                { label: '📜 Official Rules', id: 'rules' },
                { label: '🎯 Match Fixtures', id: 'matches' },
                { label: '📈 ICC World Rankings', id: 'rankings' },
                { label: '📷 Sports Moments', id: 'gallery' },
                { label: 'ℹ️ About RPW', id: 'about' }
              ].map((link) => {
                const isActive = activeNavLink === link.id;
                return (
                  <button
                    key={link.id}
                    id={`mobile-nav-link-${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-between ${
                      isActive 
                        ? 'bg-pink-600 text-white shadow-inner md:translate-x-1' 
                        : 'text-slate-700 hover:bg-pink-50 hover:text-pink-600'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={16} className={isActive ? 'text-white' : 'text-slate-400'} />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* ==========================================
          SECTION 1: HERO CONTAINER
          ========================================== */}
      <section 
        id="home" 
        className="pt-24 min-h-[580px] flex items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #E91E8C 0%, #FF6EC7 100%)' }}
      >
        {/* Subtle decorative curves and layers */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 C30,40 70,60 100,0 L100,100 L0,100 Z" fill="#FFF" />
          </svg>
        </div>
        
        {/* Extra decorative glowing circles */}
        <div className="absolute -left-32 -bottom-32 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-32 top-10 w-96 h-96 bg-pink-300/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center z-10">
          
          {/* Badge indicator */}
          <div className="inline-flex items-center space-x-1.5 bg-black/15 text-white px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6 shadow-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full pulse-live" />
            <span>International Cricket Portal</span>
          </div>

          {/* Large headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4 drop-shadow-sm">
            Welcome to <span style={{ color: '#FFF0F8' }}>RPW Cricket</span>
          </h1>

          {/* Subtext */}
          <p className="text-pink-50 text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed shadow-sm">
            Where Passion Meets the Pitch. Your premier companion book for player histories, deep rules, schedules, and live standings.
          </p>

          {/* Call To Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={() => handleNavClick('players')}
              id="cta-explore-players"
              className="w-full sm:w-auto bg-white hover:bg-pink-50 text-pink-600 font-extrabold px-8 py-4 rounded-xl transition-all shadow-md hover:shadow-lg transform active:scale-95 text-base flex items-center justify-center space-x-2"
            >
              <span>Explore Players</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => handleNavClick('rules')}
              id="cta-view-rules"
              className="w-full sm:w-auto bg-transparent border-2 border-white hover:bg-white/10 text-white font-extrabold px-8 py-4 rounded-xl transition-all transform active:scale-95 text-base flex items-center justify-center space-x-2"
            >
              <span>View Official Rules</span>
              <Info size={18} />
            </button>
          </div>

          {/* Cricket Emoji Art Grid / Decoration */}
          <div className="pt-6" id="hero-emoji-art">
            <div className="inline-flex items-center space-x-4 bg-white/10 px-8 py-5 rounded-2xl border border-white/20 backdrop-blur-md shadow-xl">
              <div className="text-center">
                <span className="block text-3xl sm:text-4xl mb-1 transform hover:scale-125 transition-transform" role="img" aria-label="bat">🏏</span>
                <span className="text-[10px] uppercase font-bold text-pink-100 tracking-wider">Willow Bat</span>
              </div>
              <div className="text-center text-pink-200">
                <span className="text-xl">★</span>
                <span className="text-xl text-white">★</span>
                <span className="text-xl">★</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl sm:text-4xl mb-1 transform hover:scale-125 transition-transform" role="img" aria-label="stadium">Stadium</span>
                <span className="text-[10px] uppercase font-bold text-pink-100 tracking-wider">🏟️ Arena</span>
              </div>
              <div className="text-center text-pink-200">
                <span className="text-xl">★</span>
                <span className="text-xl text-white">★</span>
                <span className="text-xl">★</span>
              </div>
              <div className="text-center">
                <span className="block text-3xl sm:text-4xl mb-1 transform hover:scale-125 transition-transform" role="img" aria-label="trophy">🏆</span>
                <span className="text-[10px] uppercase font-bold text-pink-100 tracking-wider">Glory</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 2: GLOBAL SEARCH BAR
          ========================================== */}
      <section className="relative z-20 -mt-8 px-4 sm:px-6 lg:px-8" id="search-section">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-pink-100 p-6 md:p-8">
          
          <div className="text-center mb-5">
            <h2 className="text-2xl font-bold text-slate-800" id="search-heading">
              Search Players &amp; Rules
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Filter matching items in real-time across both rosters and cricket bylaws.
            </p>
          </div>

          {/* Search Input field */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-pink-500">
              <Search size={22} />
            </div>
            <input
              type="text"
              id="global-search-input"
              placeholder="Search by name, role, country, rule titles, etc. (e.g. 'Virat' or 'LBW')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-12 py-4 border-2 border-pink-200 rounded-xl focus:ring-0 focus:border-pink-500 bg-pink-50/20 focus:bg-white placeholder-slate-400 text-slate-800 font-medium transition-all text-base focus:shadow-md"
            />
            {hasSearchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                id="search-clear-btn"
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-pink-500 transition-colors"
                title="Clear Search"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Real-time search status strips */}
          {hasSearchQuery && (
            <div className="mt-4 px-4 py-3 rounded-xl text-center text-sm transition-all" id="search-results-summary"
                 style={{ 
                   backgroundColor: anyResultsFound ? '#FFF0F8' : '#FEF2F2',
                   borderColor: anyResultsFound ? '#FFE0EE' : '#FEE2E2',
                   borderWidth: '1px' 
                 }}
            >
              {anyResultsFound ? (
                <p className="text-slate-700 font-medium">
                  Showing <span className="text-pink-600 font-bold">{filteredPlayers.length}</span> players 
                  and <span className="text-pink-600 font-bold">{filteredRules.length}</span> rules matching 
                  &ldquo;<span className="italic font-semibold text-pink-700">{searchQuery}</span>&rdquo;
                </p>
              ) : (
                <p className="text-red-600 font-semibold flex items-center justify-center space-x-1">
                  <span>No results found for &ldquo;<span className="italic">{searchQuery}</span>&rdquo;. Try another keyword.</span>
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ==========================================
          SECTION 3: PLAYERS MODULE (id="players")
          ========================================== */}
      <section id="players" className="py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Section title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight relative inline-block">
              Our Cricketers
              <span className="block h-1 bg-pink-500 w-1/2 mx-auto mt-2 rounded-full" />
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto mt-2.5">
              Explore professional career profiles, styles, and stats of the world's most elite cricketing stars.
            </p>
          </div>

          {/* Responsive Grid of player profiles */}
          {filteredPlayers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="player-grid-container">
              {filteredPlayers.map((player) => (
                <div 
                  key={player.id} 
                  id={`player-card-${player.id}`}
                  className="bg-blush hover-lift relative overflow-hidden rounded-2xl border border-pink-100 flex flex-col justify-between"
                  style={{ backgroundColor: '#FFF0F8', boxShadow: '0 4px 16px rgba(233,30,140,0.06)' }}
                >
                  
                  {/* Decorative card header pattern */}
                  <div className="h-2.5 bg-gradient-to-r from-pink-500 to-pink-300 w-full" />

                  <div className="p-6 flex-grow">
                    
                    {/* Header: Circle Avatar + Name and Role */}
                    <div className="flex items-center space-x-4 mb-5">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-pink-400 text-white font-extrabold text-lg flex items-center justify-center shadow-md border-2 border-white uppercase">
                        {player.initials}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 tracking-tight flex items-center space-x-1.5 leading-tight">
                          <span>{player.name}</span>
                        </h3>
                        <div className="flex items-center text-xs text-slate-500 mt-1 space-x-1.5 font-semibold">
                          <span>{player.flag} {player.country}</span>
                          <span className="text-pink-300">•</span>
                          <span className="text-pink-600 bg-pink-100/50 px-2 py-0.5 rounded-full uppercase tracking-wider text-[9px]">{player.role}</span>
                        </div>
                      </div>
                    </div>

                    {/* Technical details listed simply */}
                    <div className="space-y-2 border-t border-b border-pink-100/60 py-3 mb-5 text-sm">
                      <div className="flex justify-between items-center text-slate-500">
                        <span>Batting:</span>
                        <span className="font-semibold text-slate-700 text-right">{player.battingStyle}</span>
                      </div>
                      <div className="flex justify-between items-center text-slate-500">
                        <span>Bowling:</span>
                        <span className="font-semibold text-slate-700 text-right">{player.bowlingStyle}</span>
                      </div>
                    </div>

                    {/* Compact stats overview panel */}
                    <div className="bg-white/80 rounded-xl p-3 grid grid-cols-4 gap-2 text-center shadow-inner border border-pink-50/40">
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Matches</span>
                        <span className="text-[#1A1A2E] font-extrabold text-sm">{player.summaryStats.matches}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Runs</span>
                        <span className="text-pink-600 font-extrabold text-sm">{player.summaryStats.runs}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Wkts</span>
                        <span className="text-slate-700 font-extrabold text-sm">{player.summaryStats.wickets}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Avg</span>
                        <span className="text-[#1A1A2E] font-extrabold text-sm">{player.summaryStats.average}</span>
                      </div>
                    </div>

                  </div>

                  {/* Profile action bottom block */}
                  <div className="px-6 pb-6 pt-0 mt-auto">
                    <button
                      onClick={() => setSelectedPlayer(player)}
                      id={`btn-profile-${player.id}`}
                      className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2.5 px-4 rounded-xl transition-all shadow-md text-sm hover:shadow-lg flex items-center justify-center space-x-1.5"
                    >
                      <span>View Full Profile</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 px-6 rounded-2xl bg-slate-50 border border-slate-100" id="players-empty-view">
              <span className="inline-block text-4xl mb-2">🔍</span>
              <h3 className="text-lg font-bold text-slate-700">No Cricketers matched your search</h3>
              <p className="text-slate-500 text-sm mt-1">Try searching by player name, style, or country country flag.</p>
            </div>
          )}

        </div>
      </section>

      {/* ==========================================
          SECTION 4: ACCORDION FOR RULES (id="rules")
          ========================================== */}
      <section id="rules" className="py-20 px-4 sm:px-6 lg:px-8 bg-pink-50/30 border-t border-b border-pink-100/50 scroll-mt-10">
        <div className="max-w-4xl mx-auto">
          
          {/* Section title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight relative inline-block">
              Rules of Cricket
              <span className="block h-1 bg-pink-500 w-1/2 mx-auto mt-2 rounded-full" />
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto mt-2.5">
              The foundational cricket bylaws simplified. Learn the guidelines, extras, overs, DRS, and umpire laws.
            </p>
          </div>

          {/* Rules Accordion framework */}
          {filteredRules.length > 0 ? (
            <div className="space-y-4" id="rules-accordion-container">
              {filteredRules.map((rule, idx) => {
                const isExpanded = openAccordionIndex === idx || (hasSearchQuery && idx === filteredRules[0].id - 1);
                return (
                  <div 
                    key={rule.id}
                    id={`rule-accordion-item-${rule.id}`}
                    className="bg-white rounded-xl border border-pink-100 hover:border-pink-200 transition-all shadow-sm overflow-hidden"
                  >
                    {/* Header trigger bar */}
                    <button
                      onClick={() => setOpenAccordionIndex(isExpanded ? null : idx)}
                      id={`rule-trigger-${rule.id}`}
                      className="w-full text-left px-5 py-4 flex items-center justify-between font-bold text-base bg-white hover:bg-pink-50/20 text-slate-800 transition-colors focus:outline-none"
                    >
                      <div className="flex items-center space-x-4">
                        {/* Pink badge */}
                        <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-black text-xs shrink-0">
                          {rule.id}
                        </div>
                        <span className="hover:text-pink-600 transition-colors tracking-tight">{rule.title}</span>
                      </div>
                      <div className="text-pink-500 ml-4 shrink-0">
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </button>

                    {/* Expandable info block */}
                    {isExpanded && (
                      <div 
                        className="px-5 pb-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-pink-50/40 bg-pink-50/10"
                        id={`rule-content-${rule.id}`}
                      >
                        <p className="pt-4 text-slate-600 font-medium">
                          {rule.description}
                        </p>
                        <div className="mt-3.5 flex items-center space-x-1.5 text-xs text-pink-600/80 font-bold uppercase tracking-wider">
                          <CheckCircle size={13} />
                          <span>Official Standard ICC Guideline</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 px-6 rounded-2xl bg-white border border-slate-100 shadow-sm" id="rules-empty-view">
              <span className="inline-block text-4xl mb-2">📜</span>
              <h3 className="text-lg font-bold text-slate-700">No Cricket Rules matched your keyword</h3>
              <p className="text-slate-500 text-sm mt-1">Try querying using words like "DRS", "Overs", "Batsman", "Runs", or "Extras".</p>
            </div>
          )}

        </div>
      </section>

      {/* ==========================================
          SECTION 5: MATCH SCHEDULE (id="matches")
          ========================================== */}
      <section id="matches" className="py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight relative inline-block">
              Upcoming &amp; Recent Matches
              <span className="block h-1 bg-pink-500 w-1/2 mx-auto mt-2 rounded-full" />
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto mt-2.5">
              Live updates, upcoming schedules, and recent match reports across major stadiums worldwide.
            </p>
          </div>

          {/* Responsive Grid of Matches */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="match-cards-container">
            {MATCHES_DATA.map((match) => (
              <div 
                key={match.id}
                id={`match-card-${match.id}`}
                className="bg-white rounded-2xl border-t-4 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between"
                style={{ 
                  borderTopColor: '#E91E8C',
                  boxShadow: '0 4px 16px rgba(233,30,140,0.06)',
                  borderLeft: '1px solid #FFF0F8',
                  borderRight: '1px solid #FFF0F8',
                  borderBottom: '1px solid #FFF0F8'
                }}
              >
                
                {/* Header indicators */}
                <div className="flex justify-between items-center mb-4">
                  <span className="bg-pink-100 text-pink-600 font-extrabold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {match.format} Match
                  </span>
                  
                  {/* Status Badge */}
                  {match.status === 'Live' ? (
                    <div className="flex items-center space-x-1 bg-red-100 text-red-600 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 bg-red-600 rounded-full pulse-live" />
                      <span>Live now</span>
                    </div>
                  ) : match.status === 'Completed' ? (
                    <div className="flex items-center space-x-1 bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
                      <span>Completed</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1 bg-pink-50 text-pink-500 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
                      <span>Upcoming</span>
                    </div>
                  )}
                </div>

                {/* Matchup Duel (Teams) */}
                <div className="py-4 text-center border-b border-pink-50/50 mb-4">
                  <div className="flex items-center justify-center space-x-3 text-lg md:text-xl font-extrabold text-slate-800">
                    <span className="text-2xl" title={match.teamA}>{match.flagA}</span>
                    <span>{match.teamA}</span>
                    <span className="text-pink-400 font-normal italic text-sm">vs</span>
                    <span>{match.teamB}</span>
                    <span className="text-2xl" title={match.teamB}>{match.flagB}</span>
                  </div>
                </div>

                {/* Logistics (Location / Date) */}
                <div className="space-y-2.5 text-xs text-slate-500 mb-4">
                  <div className="flex items-center space-x-2">
                    <MapPin size={14} className="text-pink-500 shrink-0" />
                    <span className="truncate">{match.venue}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} className="text-pink-500 shrink-0" />
                    <span>{match.date}</span>
                  </div>
                </div>

                {/* Results block */}
                {match.status === 'Completed' ? (
                  <div className="bg-[#FFF0F8] px-4 py-2.5 rounded-xl border border-pink-100/60 text-center">
                    <span className="block text-[9px] uppercase font-bold text-pink-400 tracking-wider">Final Match Result</span>
                    <span className="text-pink-600 font-extrabold text-xs">{match.result}</span>
                  </div>
                ) : match.status === 'Live' ? (
                  <div className="bg-red-50/60 px-4 py-2.5 rounded-xl border border-red-100 text-center flex items-center justify-center space-x-2">
                    <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                    <span className="text-red-700 font-extrabold text-xs">Ball-by-ball reports active in dashboard</span>
                  </div>
                ) : (
                  <div className="bg-slate-50/80 px-4 py-2.5 rounded-xl border border-slate-100 text-center">
                    <span className="text-slate-500 font-medium text-xs">Pre-match statistics catalog opens 2h prior</span>
                  </div>
                )}

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 6: WORLD RANKINGS (id="rankings")
          ========================================== */}
      <section id="rankings" className="py-20 px-4 sm:px-6 lg:px-8 bg-pink-50/30 border-t border-b border-pink-100/50 scroll-mt-10">
        <div className="max-w-5xl mx-auto">
          
          {/* Section title */}
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight relative inline-block">
              ICC World Rankings
              <span className="block h-1 bg-pink-500 w-1/2 mx-auto mt-2 rounded-full" />
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto mt-2.5">
              Official standing tables across current batsman formats, fast/spin bowling models, and premier all-round play.
            </p>
          </div>

          {/* Interactive Tab Headers */}
          <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white/80 rounded-2xl shadow-sm max-w-lg mx-auto mb-8 border border-pink-150">
            {[
              { id: 'batsmen', label: 'Batsmen', icon: '🏏' },
              { id: 'bowlers', label: 'Bowlers', icon: '🎯' },
              { id: 'allRounders', label: 'All-Rounders', icon: '⚡' }
            ].map((tab) => (
              <button
                key={tab.id}
                id={`tab-ranking-${tab.id}`}
                onClick={() => setActiveRankingTab(tab.id as 'batsmen' | 'bowlers' | 'allRounders')}
                className={`flex items-center space-x-1.5 px-6 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                  activeRankingTab === tab.id 
                    ? 'bg-pink-600 text-white shadow-md transform scale-[1.02]' 
                    : 'text-slate-600 hover:text-pink-600 hover:bg-pink-50'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Ranked table details wrapper */}
          <div className="bg-white rounded-2xl shadow-xl border border-pink-100 overflow-hidden" id="rankings-table-wrapper">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                
                {/* Table Header */}
                <thead>
                  <tr className="bg-slate-50 border-b border-pink-100/40 text-slate-500 text-xs font-bold uppercase tracking-wider">
                    <th className="px-6 py-4 text-center">Rank</th>
                    <th className="px-6 py-4">Player Name</th>
                    <th className="px-6 py-4">Country Representation</th>
                    <th className="px-6 py-4 text-right">Rating Score</th>
                    <th className="px-6 py-4 text-right pr-8">Format Style</th>
                  </tr>
                </thead>

                {/* Table Body rows */}
                <tbody className="divide-y divide-pink-50/50 text-slate-700 font-semibold text-sm">
                  {RANKINGS_DATA[activeRankingTab].map((player: RankingItem) => {
                    // Highlights for Top 3 spots
                    let highlightStyle = {};
                    if (player.rank === 1) highlightStyle = { borderLeft: '4px solid #FFD700' };
                    else if (player.rank === 2) highlightStyle = { borderLeft: '4px solid #C0C0C0' };
                    else if (player.rank === 3) highlightStyle = { borderLeft: '4px solid #CD7F32' };

                    return (
                      <tr 
                        key={player.rank}
                        id={`ranking-row-${activeRankingTab}-${player.rank}`}
                        className={`hover:bg-pink-50/20 transition-all ${
                          player.rank <= 3 ? 'bg-pink-50/5' : ''
                        }`}
                        style={highlightStyle}
                      >
                        {/* Rank block with medal indices */}
                        <td className="px-6 py-4.5 text-center font-extrabold text-slate-800">
                          {player.rank === 1 ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100 text-yellow-700 text-xs" title="Gold">1</span>
                          ) : player.rank === 2 ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs" title="Silver">2</span>
                          ) : player.rank === 3 ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs" title="Bronze">3</span>
                          ) : (
                            <span>{player.rank}</span>
                          )}
                        </td>

                        {/* Name panel */}
                        <td className="px-6 py-4.5">
                          <span className="text-slate-800 font-extrabold hover:text-pink-600 transition-colors cursor-pointer block sm:inline">
                            {player.name}
                          </span>
                        </td>

                        {/* Country tag */}
                        <td className="px-6 py-4.5">
                          <div className="flex items-center space-x-1.5 text-slate-500 font-medium">
                            <span className="text-lg leading-none">{player.flag}</span>
                            <span>{player.country}</span>
                          </div>
                        </td>

                        {/* Rating block */}
                        <td className="px-6 py-4.5 text-right font-extrabold text-pink-600">
                          {player.rating}
                        </td>

                        {/* Format style tag */}
                        <td className="px-6 py-4.5 text-right pr-8">
                          <span className="bg-slate-100 text-slate-550 text-[10px] px-2.5 py-1 rounded-full uppercase font-bold tracking-widest leading-none">
                            {player.format}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>
            
            {/* Table Footer Banner */}
            <div className="bg-slate-50/50 px-6 py-4 text-center border-t border-pink-50 text-xs text-slate-400 font-medium flex flex-col sm:flex-row items-center justify-between gap-2">
              <span>* Standings represent authorized ratings computed relative to test metrics.</span>
              <span className="text-pink-500 font-semibold flex items-center space-x-1 hover:underline cursor-pointer">
                <span>View Full ICC Database</span>
                <ExternalLink size={12} />
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 7: GALLERY OF MOMENTS (id="gallery")
          ========================================== */}
      <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-white scroll-mt-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Section heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight relative inline-block">
              Cricket Moments
              <span className="block h-1 bg-pink-500 w-1/2 mx-auto mt-2 rounded-full" />
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto mt-2.5">
              Reflections of legendary sports moments, dramatic finishes, and visual milestones.
            </p>
          </div>

          {/* 3x2 Grid of Placeholders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="gallery-grid">
            {[
              { id: 1, title: "Classic Cover Drive", emoji: "🏏", caption: "The signature balance and elegant front-foot push down the pitch.", desc: "Capturing batting aesthetics in motion." },
              { id: 2, title: "Capturing the World Cup", emoji: "🏆", caption: "A global celebration that crowns tournament dominance on the international stage.", desc: "The dream of every cricket fan globally." },
              { id: 3, title: "Fans in Full Voice", emoji: "🌍", caption: "A stadium roar echoing worldwide, embodying pure game passion.", desc: "Over 100,000 voices singing in unity." },
              { id: 4, title: "Perfect Yorker Delivery", emoji: "🎯", caption: "Securing wickets by shattering middle timber at speeds over 90mph.", desc: "Unplayable late swing under pressure." },
              { id: 5, title: "Lightning Quick Stump", emoji: "⚡", caption: "Wicket-keeper speed executing run-outs inside micro-seconds of a slide.", desc: "Razor-sharp peripheral vision and gloves." },
              { id: 6, title: "Hard-Fought Test Victory", emoji: "🥇", caption: "Five grueling days of strategic back-and-forth matches wrapped up in style.", desc: "Respect and handshakes at sunset matches." }
            ].map((media) => (
              <div 
                key={media.id}
                id={`gallery-item-${media.id}`}
                className="gallery-zoom bg-blush rounded-2xl overflow-hidden border border-pink-100 flex flex-col justify-between group shadow-sm hover:shadow-lg"
                style={{ backgroundColor: '#FFF0F8' }}
              >
                
                {/* Simulated Visual Area */}
                <div 
                  style={{ background: 'linear-gradient(135deg, #E91E8C 0%, #FF6EC7 100%)' }}
                  className="h-44 flex flex-col items-center justify-center p-4 text-white relative transition-all group-hover:brightness-105"
                >
                  {/* Glowing background halo */}
                  <div className="absolute w-24 h-24 bg-white/10 rounded-full blur-xl scale-0 group-hover:scale-150 transition-all duration-700" />
                  
                  {/* Huge SVG/Emoji Art */}
                  <span className="text-5xl mb-2 filter drop-shadow transform group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300">
                    {media.emoji}
                  </span>
                  
                  <span className="text-[10px] uppercase font-black bg-black/20 text-pink-100 px-3 py-1 rounded-full tracking-widest select-none">
                    RPW Captured Moment
                  </span>
                </div>

                {/* Details area */}
                <div className="p-5 flex-grow">
                  <h3 className="font-extrabold text-slate-800 leading-tight mb-2.5 group-hover:text-pink-600 transition-colors">
                    {media.title}
                  </h3>
                  <p className="text-slate-600 text-xs mb-2 italic">
                    &ldquo;{media.caption}&rdquo;
                  </p>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    {media.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==========================================
          SECTION 8: ABOUT RPW CONTAINER (id="about")
          ========================================== */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-pink-50/30 border-t border-b border-pink-100/50 scroll-mt-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Section heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight relative inline-block">
              About RPW Cricket
              <span className="block h-1 bg-pink-500 w-1/2 mx-auto mt-2 rounded-full" />
            </h2>
            <p className="text-slate-500 text-base max-w-2xl mx-auto mt-2.5">
              Learn our values, mission, and the history behind the formulation of RPW Cricket encyclopedia.
            </p>
          </div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="about-columns">
            
            {/* Left side: Mission + Values cards */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-pink-100 text-slate-700 leading-relaxed">
                <h3 className="text-xl font-extrabold text-[#1A1A2E] mb-3 uppercase tracking-tight flex items-center space-x-2">
                  <span className="w-1.5 h-6 bg-pink-500 rounded-full" />
                  <span>Our Mission Statement</span>
                </h3>
                <p className="text-slate-650 text-sm sm:text-base">
                  At RPW Cricket, we strive to bring the rich history, tactical depth, and live pulse of international cricket directly to your screens. Our platform celebrates the legendary cricketers, the technical rules that frame this beautiful sport, and the competitive spirit that unites communities globally.
                </p>
              </div>

              {/* Three value cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="values-grid">
                
                <div className="bg-white rounded-xl p-5 shadow-sm border border-pink-100 flex flex-col justify-between hover:border-pink-300 transition-colors">
                  <div className="text-2xl mb-1.5">🔥</div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">Passion</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">Keeping the flame of international cricket burning across borders.</p>
                </div>
                
                <div className="bg-white rounded-xl p-5 shadow-sm border border-pink-100 flex flex-col justify-between hover:border-pink-300 transition-colors">
                  <div className="text-2xl mb-1.5">🏆</div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">Excellence</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">Precision-driven stats, databases, and structural rankings files.</p>
                </div>

                <div className="bg-white rounded-xl p-5 shadow-sm border border-pink-100 flex flex-col justify-between hover:border-pink-300 transition-colors">
                  <div className="text-2xl mb-1.5">👥</div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">Community</h4>
                  <p className="text-slate-400 text-[11px] leading-relaxed">Creating a shared digital home for sport lovers and cricket fans globally.</p>
                </div>

              </div>
            </div>

            {/* Right side: Why RPW + checkmarks list */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-pink-100">
              <h3 className="text-lg font-extrabold text-slate-800 mb-5 pb-2.5 border-b border-pink-50 uppercase tracking-wider">
                Why RPW Cricket?
              </h3>
              
              <ul className="space-y-4" id="why-rpw-list">
                {[
                  { title: "Official Standing Guideline", text: "Accurate catalog representing standard ICC guidelines." },
                  { title: "Ultra-Detailed Legends Vault", description: "In-depth history and career stats mapping profiles." },
                  { title: "Live Matches Hub", description: "Keep track of active tournament schedules and reviews." },
                  { title: "Multi-Format Standings", description: "Track Test, One-Day, and T20 ratings simultaneously." }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3.5">
                    <span className="text-pink-600 bg-pink-100 p-1 rounded-full shrink-0 mt-0.5" id={`check-icon-${idx}`}>
                      <CheckCircle size={15} />
                    </span>
                    <div>
                      <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">{item.title}</h4>
                      <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                        Matches standards and metrics cleanly.
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Highlights Stats Strip */}
          <div className="mt-16 bg-[#FFF0F8] rounded-2xl p-6 border border-pink-100" id="stats-strip">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-pink-600">10+</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 block">Players Profiled</span>
              </div>
              <div className="border-l border-pink-200/50">
                <span className="block text-2xl sm:text-3xl font-black text-[#1A1A2E]">12</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 block">Official Rules</span>
              </div>
              <div className="border-l border-pink-200/50">
                <span className="block text-2xl sm:text-3xl font-black text-pink-600">50+</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 block">Matches Covered</span>
              </div>
              <div className="border-l border-pink-200/50">
                <span className="block text-2xl sm:text-3xl font-black text-[#1A1A2E]">Est. 2024</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-widest mt-1 block">Established Hub</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          FOOTER CONTAINER
          ========================================== */}
      <footer className="bg-[#1A1A2E] text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t-2 border-pink-500 relative z-10" id="app-footer">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12" id="footer-columns">
            
            {/* Column 1: Logo and motto */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-3xl" role="img" aria-label="cricket footer font">🏏</span>
                <span className="font-black text-white text-xl tracking-wide uppercase">
                  RPW <span className="text-pink-500">Cricket</span>
                </span>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                The global encyclopedia designed for real fans. Archiving profiles, schedules, rules, matches, and standings with pristine design.
              </p>
              
              {/* Interactive badge */}
              <div className="pt-2">
                <span className="inline-flex bg-pink-600/10 border border-pink-500/20 text-pink-400 font-bold text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  🏏 Keep Playing, Keep Dreaming
                </span>
              </div>
            </div>

            {/* Column 2: Quick navigation links */}
            <div className="space-y-4">
              <h3 className="font-black text-pink-500 text-sm uppercase tracking-wide">
                Quick Navigation Links
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                {[
                  { label: "Home Arena", id: "home" },
                  { label: "Star Profiles", id: "players" },
                  { label: "Official Rules", id: "rules" },
                  { label: "Match Schedule", id: "matches" },
                  { label: "ICC Rankings", id: "rankings" },
                  { label: "Moments Canvas", id: "gallery" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="text-left text-slate-400 hover:text-white transition-colors py-1 hover:translate-x-1 transition-transform"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 3: Contact info banner */}
            <div className="space-y-4">
              <h3 className="font-black text-pink-500 text-sm uppercase tracking-wide">
                RPW Cricket Hub Contact
              </h3>
              <ul className="space-y-3 text-slate-400 text-xs sm:text-sm">
                <li className="flex items-center space-x-2">
                  <Mail size={16} className="text-pink-500 shrink-0" />
                  <a href="mailto:ayushayush1450@gmail.com" className="hover:text-white transition-colors text-slate-300 underline font-semibold">
                    ayushayush1450@gmail.com
                  </a>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone size={16} className="text-pink-500 shrink-0" />
                  <span>+1 (555) 0192-RPW</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin size={16} className="text-pink-500 shrink-0" />
                  <span>International Cricket Arena Hub</span>
                </li>
              </ul>
              
              {/* Dummy Social Icons */}
              <div className="pt-2 flex items-center space-x-3" id="social-icons">
                {['Facebook', 'Twitter', 'Instagram', 'YouTube'].map((social, i) => (
                  <button
                    key={social}
                    className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-all duration-300 text-xs font-black cursor-pointer shadow-inner"
                    title={`Follow RPW Cricket on ${social}`}
                  >
                    {social[0]}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Horizontal divide line */}
          <div className="border-t border-slate-800/80 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-medium">
            <span className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} RPW Cricket. All rights reserved.
            </span>
            <div className="mt-2.5 sm:mt-0 flex space-x-4">
              <button className="hover:text-white transition-colors">Terms of Play</button>
              <button className="hover:text-white transition-colors">Privacy Bylaws</button>
              <button className="hover:text-white transition-colors">Staff Hub</button>
            </div>
          </div>

        </div>
      </footer>

      {/* ==========================================
          MODAL COMPONENT (PLAYER HIGHLIGHT VAULT)
          ========================================== */}
      {selectedPlayer && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6"
          id="profile-modal-overlay"
        >
          {/* Backdrop layer */}
          <div 
            className="fixed inset-0 bg-slate-900 animate-overlay cursor-pointer"
            onClick={() => setSelectedPlayer(null)}
            id="modal-backdrop"
          />

          {/* Content panel */}
          <div 
            className="bg-white rounded-2xl shadow-2xl relative w-full max-w-3xl overflow-hidden animate-modal-in z-50 border border-pink-100"
            id="profile-modal-content"
          >
            
            {/* Gradient Modal Banner */}
            <div 
              style={{ background: 'linear-gradient(135deg, #E91E8C 0%, #FF6EC7 100%)' }}
              className="p-6 relative text-white"
            >
              
              {/* Close Button top right */}
              <button
                onClick={() => setSelectedPlayer(null)}
                id="modal-close-times"
                className="absolute top-4 right-4 bg-black/15 hover:bg-black/35 text-white w-8 h-8 rounded-full flex items-center justify-center transition-all focus:outline-none cursor-pointer"
                title="Collapse Profile"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left pt-2">
                <div className="w-16 h-16 rounded-full bg-white text-pink-600 font-extrabold text-2xl flex items-center justify-center shadow-md mb-3 sm:mb-0">
                  {selectedPlayer.initials}
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight">{selectedPlayer.fullName}</h3>
                  <p className="text-pink-100 text-xs sm:text-sm font-semibold mt-1 flex items-center justify-center sm:justify-start space-x-1.5">
                    <span>{selectedPlayer.flag} {selectedPlayer.country}</span>
                    <span>•</span>
                    <span className="uppercase tracking-widest text-[10px] bg-white/15 px-2 py-0.5 rounded-full">{selectedPlayer.role}</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Scrollable details wrapper */}
            <div className="p-6 overflow-y-auto max-h-[70vh] space-y-6" id="modal-scroller">
              
              {/* Logistics Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-pink-50 pb-5 text-sm">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400">Date of Birth</span>
                  <span className="text-slate-800 font-extrabold mt-0.5 block">{selectedPlayer.dob}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400">Hometown</span>
                  <span className="text-slate-800 font-extrabold mt-0.5 block">{selectedPlayer.hometown}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-bold text-slate-400">Batting / Bowling Styles</span>
                  <span className="text-pink-600 font-extrabold mt-0.5 block truncate">
                    {selectedPlayer.battingStyle} / {selectedPlayer.bowlingStyle}
                  </span>
                </div>
              </div>

              {/* Career overview details */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Career History</h4>
                <p className="text-slate-650 text-sm leading-relaxed font-semibold bg-[#FFF0F8] p-4 rounded-xl border border-pink-50/50">
                  {selectedPlayer.overview}
                </p>
              </div>

              {/* Debut Info */}
              <div className="text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="font-extrabold text-slate-550 block uppercase tracking-wide mb-1 text-[10px]">
                  International Debut Milestone
                </span>
                <span className="text-slate-700 font-semibold">{selectedPlayer.internationalDebut}</span>
              </div>

              {/* Detailed statistical matrices formatted cleanly */}
              <div className="space-y-2.5">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Detailed Format Stat-Matrix</h4>
                <div className="overflow-x-auto rounded-xl border border-pink-100 overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-pink-100/50 text-slate-500 font-bold uppercase tracking-wider">
                        <th className="px-4 py-2.5">Format Line</th>
                        <th className="px-4 py-2.5 text-right">Matches</th>
                        <th className="px-4 py-2.5 text-right">Runs scored</th>
                        <th className="px-4 py-2.5 text-right">Wickets taken</th>
                        <th className="px-4 py-2.5 text-right">Average (Avg)</th>
                        <th className="px-4 py-2.5 text-right pr-6">Strike Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-pink-50/40 text-slate-700 font-bold">
                      <tr className="hover:bg-pink-50/10">
                        <td className="px-4 py-3 text-slate-800">Test Matches</td>
                        <td className="px-4 py-3 text-right">{selectedPlayer.stats.test.matches}</td>
                        <td className="px-4 py-3 text-right text-pink-600">{selectedPlayer.stats.test.runs}</td>
                        <td className="px-4 py-3 text-right text-slate-500">{selectedPlayer.stats.test.wickets}</td>
                        <td className="px-4 py-3 text-right">{selectedPlayer.stats.test.average.toFixed(2)}</td>
                        <td className="px-4 py-3 text-right pr-6 text-slate-400">{selectedPlayer.stats.test.strikeRate.toFixed(2)}</td>
                      </tr>
                      <tr className="hover:bg-pink-50/10">
                        <td className="px-4 py-3 text-slate-800">ODI matches</td>
                        <td className="px-4 py-3 text-right">{selectedPlayer.stats.odi.matches}</td>
                        <td className="px-4 py-3 text-right text-pink-600">{selectedPlayer.stats.odi.runs}</td>
                        <td className="px-4 py-3 text-right text-slate-500">{selectedPlayer.stats.odi.wickets}</td>
                        <td className="px-4 py-3 text-right">{selectedPlayer.stats.odi.average.toFixed(2)}</td>
                        <td className="px-4 py-3 text-right pr-6 text-slate-400">{selectedPlayer.stats.odi.strikeRate.toFixed(2)}</td>
                      </tr>
                      <tr className="hover:bg-pink-50/10">
                        <td className="px-4 py-3 text-slate-800">T20I matches</td>
                        <td className="px-4 py-3 text-right">{selectedPlayer.stats.t20i.matches}</td>
                        <td className="px-4 py-3 text-right text-pink-600">{selectedPlayer.stats.t20i.runs}</td>
                        <td className="px-4 py-3 text-right text-slate-500">{selectedPlayer.stats.t20i.wickets}</td>
                        <td className="px-4 py-3 text-right">{selectedPlayer.stats.t20i.average.toFixed(2)}</td>
                        <td className="px-4 py-3 text-right pr-6 text-slate-400">{selectedPlayer.stats.t20i.strikeRate.toFixed(2)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Notable Achievements Bullets */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Notable Career Accomplishments</h4>
                <ul className="space-y-2" id="modal-achievements">
                  {selectedPlayer.achievements.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-slate-600 text-sm">
                      <span className="text-pink-500 mt-1 shrink-0">
                        <Award size={15} />
                      </span>
                      <span className="font-semibold">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Modal Bottom control strip */}
            <div className="bg-slate-50 px-6 py-4 border-t border-pink-50/80 flex items-center justify-between" id="modal-footer-control">
              <span className="text-slate-400 text-xs font-semibold">RPW Cricket Verification Stamp ✔</span>
              <button
                onClick={() => setSelectedPlayer(null)}
                id="btn-close-modal-bottom"
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-5 py-2 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
