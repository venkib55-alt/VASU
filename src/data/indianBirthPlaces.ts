// Verified WGS84 Latitude, Longitude & Timezone Presets for Indian States, UTs & Global Cities
// Enables accurate Sidereal (Lahiri) Lagna (Ascendant), Moon longitude, and Vedic Birth Chart computation.

export interface BirthCityPreset {
  id: string;
  name: string;
  state: string;
  country: string;
  label: string;
  lat: number;
  lon: number;
  tzOffsetHours: number;
  tzShort: string;
  aliases?: string[];
}

function makeIndiaCity(
  id: string,
  name: string,
  state: string,
  lat: number,
  lon: number,
  aliases?: string[]
): BirthCityPreset {
  return {
    id,
    name,
    state,
    country: 'India',
    label: `${name}, ${state} (IST +5:30)`,
    lat,
    lon,
    tzOffsetHours: 5.5,
    tzShort: 'IST +5:30',
    aliases,
  };
}

function makeGlobalCity(
  id: string,
  name: string,
  state: string,
  country: string,
  lat: number,
  lon: number,
  tzOffsetHours: number,
  tzShort: string,
  aliases?: string[]
): BirthCityPreset {
  const regionPart = state ? `${state}, ${country}` : country;
  return {
    id,
    name,
    state: 'International (Global / NRI)',
    country,
    label: `${name}, ${regionPart} (${tzShort})`,
    lat,
    lon,
    tzOffsetHours,
    tzShort,
    aliases,
  };
}

export const BIRTH_CITY_PRESETS: BirthCityPreset[] = [
  // ============================================================================
  // ANDHRA PRADESH
  // ============================================================================
  makeIndiaCity('vijayawada', 'Vijayawada', 'Andhra Pradesh', 16.5062, 80.648, ['AP', 'Bezawada']),
  makeIndiaCity('visakhapatnam', 'Visakhapatnam', 'Andhra Pradesh', 17.6868, 83.2185, ['Vizag', 'Waltair', 'AP']),
  makeIndiaCity('tirupati', 'Tirupati', 'Andhra Pradesh', 13.6288, 79.4192, ['Tirumala', 'AP']),
  makeIndiaCity('guntur', 'Guntur', 'Andhra Pradesh', 16.3067, 80.4365, ['AP']),
  makeIndiaCity('nellore', 'Nellore', 'Andhra Pradesh', 14.4426, 79.9865, ['AP']),
  makeIndiaCity('kurnool', 'Kurnool', 'Andhra Pradesh', 15.8281, 78.0373, ['AP']),
  makeIndiaCity('kakinada', 'Kakinada', 'Andhra Pradesh', 16.9891, 82.2475, ['AP']),
  makeIndiaCity('rajahmundry', 'Rajahmundry', 'Andhra Pradesh', 17.0005, 81.804, ['Rajamahendravaram', 'AP']),
  makeIndiaCity('kadapa', 'Kadapa', 'Andhra Pradesh', 14.4673, 78.8242, ['Cuddapah', 'AP']),
  makeIndiaCity('anantapur', 'Anantapur', 'Andhra Pradesh', 14.6819, 77.6006, ['Ananthapuramu', 'AP']),
  makeIndiaCity('eluru', 'Eluru', 'Andhra Pradesh', 16.7107, 81.0952, ['AP']),
  makeIndiaCity('ongole', 'Ongole', 'Andhra Pradesh', 15.5057, 80.0499, ['Prakasam', 'AP']),
  makeIndiaCity('srikakulam', 'Srikakulam', 'Andhra Pradesh', 18.2949, 83.8938, ['AP']),
  makeIndiaCity('vizianagaram', 'Vizianagaram', 'Andhra Pradesh', 18.1067, 83.3956, ['AP']),
  makeIndiaCity('chittoor', 'Chittoor', 'Andhra Pradesh', 13.2172, 79.1003, ['AP']),
  makeIndiaCity('machilipatnam', 'Machilipatnam', 'Andhra Pradesh', 16.1875, 81.1389, ['Bandar', 'Krishna', 'AP']),
  makeIndiaCity('bhimavaram', 'Bhimavaram', 'Andhra Pradesh', 16.5449, 81.5212, ['West Godavari', 'AP']),
  makeIndiaCity('tenali', 'Tenali', 'Andhra Pradesh', 16.2428, 80.64, ['AP']),
  makeIndiaCity('nandyal', 'Nandyal', 'Andhra Pradesh', 15.4777, 78.4836, ['AP']),
  makeIndiaCity('proddatur', 'Proddatur', 'Andhra Pradesh', 14.7502, 78.5481, ['AP']),
  makeIndiaCity('adoni', 'Adoni', 'Andhra Pradesh', 15.6279, 77.275, ['AP']),
  makeIndiaCity('hindupur', 'Hindupur', 'Andhra Pradesh', 13.8281, 77.4914, ['AP']),
  makeIndiaCity('amalapuram', 'Amalapuram', 'Andhra Pradesh', 16.5787, 82.0061, ['Konaseema', 'AP']),
  makeIndiaCity('srikalahasti', 'Srikalahasti', 'Andhra Pradesh', 13.7498, 79.6984, ['Kalahasti', 'AP']),
  makeIndiaCity('srisailam', 'Srisailam', 'Andhra Pradesh', 16.0733, 78.8687, ['AP']),

  // ============================================================================
  // TELANGANA
  // ============================================================================
  makeIndiaCity('hyderabad', 'Hyderabad', 'Telangana', 17.385, 78.4867, ['Secunderabad', 'TS', 'TG']),
  makeIndiaCity('warangal', 'Warangal', 'Telangana', 17.9689, 79.5941, ['Hanamkonda', 'TS']),
  makeIndiaCity('nizamabad', 'Nizamabad', 'Telangana', 18.6725, 78.0941, ['TS']),
  makeIndiaCity('karimnagar', 'Karimnagar', 'Telangana', 18.4386, 79.1288, ['TS']),
  makeIndiaCity('khammam', 'Khammam', 'Telangana', 17.2473, 80.1514, ['TS']),
  makeIndiaCity('ramagundam', 'Ramagundam', 'Telangana', 18.7557, 79.474, ['Peddapalli', 'TS']),
  makeIndiaCity('mahbubnagar', 'Mahbubnagar', 'Telangana', 16.7488, 78.0035, ['Palamuru', 'TS']),
  makeIndiaCity('nalgonda', 'Nalgonda', 'Telangana', 17.0575, 79.2684, ['TS']),
  makeIndiaCity('adilabad', 'Adilabad', 'Telangana', 19.6641, 78.532, ['TS']),
  makeIndiaCity('suryapet', 'Suryapet', 'Telangana', 17.1314, 79.6336, ['TS']),
  makeIndiaCity('siddipet', 'Siddipet', 'Telangana', 18.1019, 78.8521, ['TS']),
  makeIndiaCity('miryalaguda', 'Miryalaguda', 'Telangana', 16.8722, 79.5625, ['TS']),
  makeIndiaCity('sangareddy', 'Sangareddy', 'Telangana', 17.614, 78.0816, ['Medak', 'TS']),
  makeIndiaCity('mancherial', 'Mancherial', 'Telangana', 18.8714, 79.4443, ['TS']),
  makeIndiaCity('bhadrachalam', 'Bhadrachalam', 'Telangana', 17.6688, 80.8936, ['TS']),
  makeIndiaCity('yadagirigutta', 'Yadagirigutta', 'Telangana', 17.5886, 78.9436, ['Yadadri', 'TS']),

  // ============================================================================
  // TAMIL NADU
  // ============================================================================
  makeIndiaCity('chennai', 'Chennai', 'Tamil Nadu', 13.0827, 80.2707, ['Madras', 'TN']),
  makeIndiaCity('coimbatore', 'Coimbatore', 'Tamil Nadu', 11.0168, 76.9558, ['Kovai', 'TN']),
  makeIndiaCity('madurai', 'Madurai', 'Tamil Nadu', 9.9252, 78.1198, ['TN']),
  makeIndiaCity('tiruchirappalli', 'Tiruchirappalli', 'Tamil Nadu', 10.7905, 78.7047, ['Trichy', 'Srirangam', 'TN']),
  makeIndiaCity('salem', 'Salem', 'Tamil Nadu', 11.6643, 78.146, ['TN']),
  makeIndiaCity('tirunelveli', 'Tirunelveli', 'Tamil Nadu', 8.7139, 77.7567, ['Nellai', 'TN']),
  makeIndiaCity('erode', 'Erode', 'Tamil Nadu', 11.341, 77.7172, ['TN']),
  makeIndiaCity('vellore', 'Vellore', 'Tamil Nadu', 12.9165, 79.1325, ['TN']),
  makeIndiaCity('thoothukudi', 'Thoothukudi', 'Tamil Nadu', 8.7642, 78.1348, ['Tuticorin', 'TN']),
  makeIndiaCity('thanjavur', 'Thanjavur', 'Tamil Nadu', 10.787, 79.1378, ['Tanjore', 'TN']),
  makeIndiaCity('dindigul', 'Dindigul', 'Tamil Nadu', 10.3624, 77.9695, ['TN']),
  makeIndiaCity('kanchipuram', 'Kanchipuram', 'Tamil Nadu', 12.8342, 79.7036, ['Kanchi', 'TN']),
  makeIndiaCity('nagercoil', 'Nagercoil', 'Tamil Nadu', 8.1833, 77.4119, ['Kanyakumari', 'TN']),
  makeIndiaCity('kumbakonam', 'Kumbakonam', 'Tamil Nadu', 10.9602, 79.3845, ['TN']),
  makeIndiaCity('tiruppur', 'Tiruppur', 'Tamil Nadu', 11.1085, 77.3411, ['TN']),
  makeIndiaCity('hosur', 'Hosur', 'Tamil Nadu', 12.7409, 77.8253, ['TN']),
  makeIndiaCity('karur', 'Karur', 'Tamil Nadu', 10.9601, 78.0766, ['TN']),
  makeIndiaCity('cuddalore', 'Cuddalore', 'Tamil Nadu', 11.748, 79.7714, ['TN']),
  makeIndiaCity('tiruvannamalai', 'Tiruvannamalai', 'Tamil Nadu', 12.2253, 79.0747, ['Arunachalam', 'TN']),
  makeIndiaCity('chidambaram', 'Chidambaram', 'Tamil Nadu', 11.3992, 79.6935, ['TN']),
  makeIndiaCity('rameswaram', 'Rameswaram', 'Tamil Nadu', 9.2876, 79.3129, ['TN']),
  makeIndiaCity('ooty', 'Ooty (Udhagamandalam)', 'Tamil Nadu', 11.4102, 76.695, ['Nilgiris', 'TN']),

  // ============================================================================
  // KARNATAKA
  // ============================================================================
  makeIndiaCity('bengaluru', 'Bengaluru', 'Karnataka', 12.9716, 77.5946, ['Bangalore', 'KA']),
  makeIndiaCity('mysuru', 'Mysuru', 'Karnataka', 12.2958, 76.6394, ['Mysore', 'KA']),
  makeIndiaCity('mangaluru', 'Mangaluru', 'Karnataka', 12.9141, 74.856, ['Mangalore', 'KA']),
  makeIndiaCity('hubballi', 'Hubballi-Dharwad', 'Karnataka', 15.3647, 75.124, ['Hubli', 'Dharwad', 'KA']),
  makeIndiaCity('belagavi', 'Belagavi', 'Karnataka', 15.8497, 74.4977, ['Belgaum', 'KA']),
  makeIndiaCity('kalaburagi', 'Kalaburagi', 'Karnataka', 17.3297, 76.8343, ['Gulbarga', 'KA']),
  makeIndiaCity('ballari', 'Ballari', 'Karnataka', 15.1394, 76.9214, ['Bellary', 'KA']),
  makeIndiaCity('davanagere', 'Davanagere', 'Karnataka', 14.4644, 75.9218, ['KA']),
  makeIndiaCity('shivamogga', 'Shivamogga', 'Karnataka', 13.9299, 75.5681, ['Shimoga', 'KA']),
  makeIndiaCity('tumakuru', 'Tumakuru', 'Karnataka', 13.3379, 77.1173, ['Tumkur', 'KA']),
  makeIndiaCity('udupi', 'Udupi', 'Karnataka', 13.3409, 74.7421, ['Manipal', 'KA']),
  makeIndiaCity('raichur', 'Raichur', 'Karnataka', 16.212, 77.3439, ['KA']),
  makeIndiaCity('vijayapura', 'Vijayapura', 'Karnataka', 16.8302, 75.71, ['Bijapur', 'KA']),
  makeIndiaCity('bidar', 'Bidar', 'Karnataka', 17.9104, 77.5199, ['KA']),
  makeIndiaCity('hassan', 'Hassan', 'Karnataka', 13.0033, 76.1004, ['KA']),
  makeIndiaCity('mandya', 'Mandya', 'Karnataka', 12.5218, 76.8951, ['KA']),
  makeIndiaCity('kolar', 'Kolar', 'Karnataka', 13.1362, 78.1292, ['KA']),
  makeIndiaCity('chikkamagaluru', 'Chikkamagaluru', 'Karnataka', 13.3161, 75.772, ['Sringeri', 'KA']),
  makeIndiaCity('chitradurga', 'Chitradurga', 'Karnataka', 14.2251, 76.398, ['KA']),
  makeIndiaCity('hospet', 'Hospet (Vijayanagara)', 'Karnataka', 15.2689, 76.3909, ['Hampi', 'KA']),
  makeIndiaCity('gokarna', 'Gokarna', 'Karnataka', 14.5479, 74.3188, ['Karwar', 'KA']),

  // ============================================================================
  // KERALA
  // ============================================================================
  makeIndiaCity('kochi', 'Kochi', 'Kerala', 9.9312, 76.2673, ['Cochin', 'Ernakulam', 'KL']),
  makeIndiaCity('thiruvananthapuram', 'Thiruvananthapuram', 'Kerala', 8.5241, 76.9366, ['Trivandrum', 'KL']),
  makeIndiaCity('kozhikode', 'Kozhikode', 'Kerala', 11.2588, 75.7804, ['Calicut', 'KL']),
  makeIndiaCity('thrissur', 'Thrissur', 'Kerala', 10.5276, 76.2144, ['Trichur', 'KL']),
  makeIndiaCity('kollam', 'Kollam', 'Kerala', 8.8932, 76.6141, ['Quilon', 'KL']),
  makeIndiaCity('kannur', 'Kannur', 'Kerala', 11.8745, 75.3704, ['Cannanore', 'KL']),
  makeIndiaCity('alappuzha', 'Alappuzha', 'Kerala', 9.4981, 76.3388, ['Alleppey', 'KL']),
  makeIndiaCity('kottayam', 'Kottayam', 'Kerala', 9.5916, 76.5222, ['KL']),
  makeIndiaCity('palakkad', 'Palakkad', 'Kerala', 10.7867, 76.6548, ['Palghat', 'KL']),
  makeIndiaCity('malappuram', 'Malappuram', 'Kerala', 11.051, 76.0711, ['KL']),
  makeIndiaCity('kasaragod', 'Kasaragod', 'Kerala', 12.4996, 74.9869, ['KL']),
  makeIndiaCity('pathanamthitta', 'Pathanamthitta', 'Kerala', 9.2648, 76.787, ['Sabarimala', 'KL']),
  makeIndiaCity('guruvayur', 'Guruvayur', 'Kerala', 10.594, 76.0369, ['KL']),
  makeIndiaCity('kalpetta', 'Kalpetta (Wayanad)', 'Kerala', 11.6103, 76.0828, ['Wayanad', 'KL']),

  // ============================================================================
  // MAHARASHTRA
  // ============================================================================
  makeIndiaCity('mumbai', 'Mumbai', 'Maharashtra', 19.076, 72.8777, ['Bombay', 'MH']),
  makeIndiaCity('pune', 'Pune', 'Maharashtra', 18.5204, 73.8567, ['Poona', 'MH']),
  makeIndiaCity('nagpur', 'Nagpur', 'Maharashtra', 21.1458, 79.0882, ['MH']),
  makeIndiaCity('nashik', 'Nashik', 'Maharashtra', 19.9975, 73.7898, ['Trimbakeshwar', 'MH']),
  makeIndiaCity('thane', 'Thane', 'Maharashtra', 19.2183, 72.9781, ['Navi Mumbai', 'MH']),
  makeIndiaCity('aurangabad', 'Chhatrapati Sambhajinagar (Aurangabad)', 'Maharashtra', 19.8762, 75.3433, ['Aurangabad', 'MH']),
  makeIndiaCity('solapur', 'Solapur', 'Maharashtra', 17.6599, 75.9064, ['Pandharpur', 'MH']),
  makeIndiaCity('kolhapur', 'Kolhapur', 'Maharashtra', 16.705, 74.2433, ['MH']),
  makeIndiaCity('amravati', 'Amravati', 'Maharashtra', 20.9374, 77.7796, ['MH']),
  makeIndiaCity('sangli', 'Sangli', 'Maharashtra', 16.8524, 74.5815, ['Miraj', 'MH']),
  makeIndiaCity('jalgaon', 'Jalgaon', 'Maharashtra', 21.0077, 75.5626, ['MH']),
  makeIndiaCity('akola', 'Akola', 'Maharashtra', 20.7002, 77.0082, ['MH']),
  makeIndiaCity('latur', 'Latur', 'Maharashtra', 18.4088, 76.5604, ['MH']),
  makeIndiaCity('ahmednagar', 'Ahilyanagar (Ahmednagar)', 'Maharashtra', 19.0948, 74.748, ['Ahmednagar', 'Shirdi', 'MH']),
  makeIndiaCity('shirdi', 'Shirdi', 'Maharashtra', 19.7645, 74.4762, ['MH']),
  makeIndiaCity('nanded', 'Nanded', 'Maharashtra', 19.1383, 77.321, ['MH']),
  makeIndiaCity('satara', 'Satara', 'Maharashtra', 17.6805, 74.0183, ['MH']),
  makeIndiaCity('ratnagiri', 'Ratnagiri', 'Maharashtra', 16.9902, 73.312, ['Konkan', 'MH']),

  // ============================================================================
  // GUJARAT
  // ============================================================================
  makeIndiaCity('ahmedabad', 'Ahmedabad', 'Gujarat', 23.0225, 72.5714, ['Amdavad', 'GJ']),
  makeIndiaCity('surat', 'Surat', 'Gujarat', 21.1702, 72.8311, ['GJ']),
  makeIndiaCity('vadodara', 'Vadodara', 'Gujarat', 22.3072, 73.1812, ['Baroda', 'GJ']),
  makeIndiaCity('rajkot', 'Rajkot', 'Gujarat', 22.3039, 70.8022, ['GJ']),
  makeIndiaCity('bhavnagar', 'Bhavnagar', 'Gujarat', 21.7645, 72.1519, ['GJ']),
  makeIndiaCity('jamnagar', 'Jamnagar', 'Gujarat', 22.4707, 70.0577, ['GJ']),
  makeIndiaCity('junagadh', 'Junagadh', 'Gujarat', 21.5222, 70.4579, ['GJ']),
  makeIndiaCity('gandhinagar', 'Gandhinagar', 'Gujarat', 23.2156, 72.6369, ['GJ']),
  makeIndiaCity('anand', 'Anand', 'Gujarat', 22.5645, 72.9289, ['Nadiad', 'GJ']),
  makeIndiaCity('bharuch', 'Bharuch', 'Gujarat', 21.7051, 72.9959, ['GJ']),
  makeIndiaCity('bhuj', 'Bhuj (Kutch)', 'Gujarat', 23.242, 69.6669, ['Kutch', 'GJ']),
  makeIndiaCity('dwarka', 'Dwarka', 'Gujarat', 22.2442, 68.9685, ['GJ']),
  makeIndiaCity('somnath', 'Somnath (Veraval)', 'Gujarat', 20.888, 70.4012, ['Veraval', 'GJ']),
  makeIndiaCity('mehsana', 'Mehsana', 'Gujarat', 23.588, 72.3693, ['GJ']),

  // ============================================================================
  // DELHI NCR
  // ============================================================================
  makeIndiaCity('delhi', 'New Delhi', 'Delhi NCR', 28.6139, 77.209, ['Delhi', 'NCR', 'DL']),
  makeIndiaCity('noida', 'Noida', 'Delhi NCR', 28.5355, 77.391, ['Greater Noida', 'NCR']),
  makeIndiaCity('gurugram', 'Gurugram', 'Delhi NCR', 28.4595, 77.0266, ['Gurgaon', 'NCR']),
  makeIndiaCity('faridabad', 'Faridabad', 'Delhi NCR', 28.4089, 77.3178, ['NCR']),
  makeIndiaCity('ghaziabad', 'Ghaziabad', 'Delhi NCR', 28.6692, 77.4538, ['NCR']),

  // ============================================================================
  // UTTAR PRADESH
  // ============================================================================
  makeIndiaCity('lucknow', 'Lucknow', 'Uttar Pradesh', 26.8467, 80.9462, ['UP']),
  makeIndiaCity('varanasi', 'Varanasi', 'Uttar Pradesh', 25.3176, 82.9739, ['Kashi', 'Banaras', 'UP']),
  makeIndiaCity('kanpur', 'Kanpur', 'Uttar Pradesh', 26.4499, 80.3319, ['UP']),
  makeIndiaCity('agra', 'Agra', 'Uttar Pradesh', 27.1767, 78.0081, ['UP']),
  makeIndiaCity('prayagraj', 'Prayagraj', 'Uttar Pradesh', 25.4358, 81.8463, ['Allahabad', 'UP']),
  makeIndiaCity('ayodhya', 'Ayodhya', 'Uttar Pradesh', 26.7922, 82.1998, ['Faizabad', 'UP']),
  makeIndiaCity('mathura', 'Mathura', 'Uttar Pradesh', 27.4924, 77.6737, ['Vrindavan', 'UP']),
  makeIndiaCity('meerut', 'Meerut', 'Uttar Pradesh', 28.9845, 77.7064, ['UP']),
  makeIndiaCity('gorakhpur', 'Gorakhpur', 'Uttar Pradesh', 26.7606, 83.3732, ['UP']),
  makeIndiaCity('bareilly', 'Bareilly', 'Uttar Pradesh', 28.367, 79.4304, ['UP']),
  makeIndiaCity('aligarh', 'Aligarh', 'Uttar Pradesh', 27.8974, 78.088, ['UP']),
  makeIndiaCity('moradabad', 'Moradabad', 'Uttar Pradesh', 28.8386, 78.7733, ['UP']),
  makeIndiaCity('jhansi', 'Jhansi', 'Uttar Pradesh', 25.4484, 78.5685, ['UP']),
  makeIndiaCity('saharanpur', 'Saharanpur', 'Uttar Pradesh', 29.968, 77.5552, ['UP']),
  makeIndiaCity('mirzapur', 'Mirzapur (Vindhyachal)', 'Uttar Pradesh', 25.1337, 82.5644, ['Vindhyachal', 'UP']),

  // ============================================================================
  // RAJASTHAN
  // ============================================================================
  makeIndiaCity('jaipur', 'Jaipur', 'Rajasthan', 26.9124, 75.7873, ['RJ']),
  makeIndiaCity('jodhpur', 'Jodhpur', 'Rajasthan', 26.2389, 73.0243, ['RJ']),
  makeIndiaCity('udaipur', 'Udaipur', 'Rajasthan', 24.5854, 73.7125, ['Nathdwara', 'RJ']),
  makeIndiaCity('kota', 'Kota', 'Rajasthan', 25.2138, 75.8648, ['RJ']),
  makeIndiaCity('ajmer', 'Ajmer', 'Rajasthan', 26.4499, 74.6399, ['Pushkar', 'RJ']),
  makeIndiaCity('bikaner', 'Bikaner', 'Rajasthan', 28.0229, 73.3119, ['RJ']),
  makeIndiaCity('alwar', 'Alwar', 'Rajasthan', 27.553, 76.6346, ['RJ']),
  makeIndiaCity('bhilwara', 'Bhilwara', 'Rajasthan', 25.3407, 74.6313, ['RJ']),
  makeIndiaCity('sikar', 'Sikar', 'Rajasthan', 27.6094, 75.1399, ['Khatu Shyam', 'RJ']),
  makeIndiaCity('sri-ganganagar', 'Sri Ganganagar', 'Rajasthan', 29.9094, 73.88, ['RJ']),
  makeIndiaCity('bharatpur', 'Bharatpur', 'Rajasthan', 27.2152, 77.503, ['RJ']),

  // ============================================================================
  // MADHYA PRADESH
  // ============================================================================
  makeIndiaCity('bhopal', 'Bhopal', 'Madhya Pradesh', 23.2599, 77.4126, ['MP']),
  makeIndiaCity('indore', 'Indore', 'Madhya Pradesh', 22.7196, 75.8577, ['MP']),
  makeIndiaCity('jabalpur', 'Jabalpur', 'Madhya Pradesh', 23.1815, 79.9864, ['MP']),
  makeIndiaCity('gwalior', 'Gwalior', 'Madhya Pradesh', 26.2183, 78.1828, ['MP']),
  makeIndiaCity('ujjain', 'Ujjain', 'Madhya Pradesh', 23.1765, 75.7885, ['Mahakaleshwar', 'MP']),
  makeIndiaCity('sagar', 'Sagar', 'Madhya Pradesh', 23.8388, 78.7378, ['MP']),
  makeIndiaCity('rewa', 'Rewa', 'Madhya Pradesh', 24.5362, 81.3037, ['MP']),
  makeIndiaCity('satna', 'Satna', 'Madhya Pradesh', 24.6005, 80.8322, ['Maihar', 'MP']),
  makeIndiaCity('ratlam', 'Ratlam', 'Madhya Pradesh', 23.3315, 75.0367, ['MP']),
  makeIndiaCity('omkareshwar', 'Omkareshwar (Khandwa)', 'Madhya Pradesh', 22.2455, 76.1511, ['Khandwa', 'MP']),

  // ============================================================================
  // WEST BENGAL
  // ============================================================================
  makeIndiaCity('kolkata', 'Kolkata', 'West Bengal', 22.5726, 88.3639, ['Calcutta', 'Howrah', 'WB']),
  makeIndiaCity('siliguri', 'Siliguri', 'West Bengal', 26.7271, 88.3953, ['WB']),
  makeIndiaCity('durgapur', 'Durgapur', 'West Bengal', 23.5204, 87.3119, ['WB']),
  makeIndiaCity('asansol', 'Asansol', 'West Bengal', 23.6739, 86.9524, ['WB']),
  makeIndiaCity('darjeeling', 'Darjeeling', 'West Bengal', 27.041, 88.2663, ['WB']),
  makeIndiaCity('kharagpur', 'Kharagpur', 'West Bengal', 22.346, 87.232, ['Midnapore', 'WB']),
  makeIndiaCity('bardhaman', 'Bardhaman', 'West Bengal', 23.2324, 87.8615, ['Burdwan', 'WB']),
  makeIndiaCity('malda', 'Malda', 'West Bengal', 25.0108, 88.1411, ['WB']),
  makeIndiaCity('mayapur', 'Mayapur (Nabadwip)', 'West Bengal', 23.4232, 88.3881, ['Nabadwip', 'WB']),

  // ============================================================================
  // BIHAR
  // ============================================================================
  makeIndiaCity('patna', 'Patna', 'Bihar', 25.5941, 85.1376, ['BR']),
  makeIndiaCity('gaya', 'Gaya', 'Bihar', 24.7914, 85.0002, ['Bodh Gaya', 'BR']),
  makeIndiaCity('bhagalpur', 'Bhagalpur', 'Bihar', 25.2425, 86.9842, ['BR']),
  makeIndiaCity('muzaffarpur', 'Muzaffarpur', 'Bihar', 26.1197, 85.391, ['BR']),
  makeIndiaCity('darbhanga', 'Darbhanga', 'Bihar', 26.1542, 85.8918, ['Mithila', 'BR']),
  makeIndiaCity('purnia', 'Purnia', 'Bihar', 25.7771, 87.4753, ['BR']),
  makeIndiaCity('begusarai', 'Begusarai', 'Bihar', 25.4182, 86.1272, ['BR']),
  makeIndiaCity('arrah', 'Arrah', 'Bihar', 25.5541, 84.6665, ['Bhojpur', 'BR']),

  // ============================================================================
  // ODISHA
  // ============================================================================
  makeIndiaCity('bhubaneswar', 'Bhubaneswar', 'Odisha', 20.2961, 85.8245, ['Orissa', 'OD']),
  makeIndiaCity('cuttack', 'Cuttack', 'Odisha', 20.4625, 85.883, ['OD']),
  makeIndiaCity('puri', 'Puri', 'Odisha', 19.8135, 85.8312, ['Jagannath', 'OD']),
  makeIndiaCity('rourkela', 'Rourkela', 'Odisha', 22.2604, 84.8536, ['OD']),
  makeIndiaCity('sambalpur', 'Sambalpur', 'Odisha', 21.4669, 83.9812, ['OD']),
  makeIndiaCity('berhampur', 'Berhampur (Brahmapur)', 'Odisha', 19.315, 84.7941, ['Ganjam', 'OD']),
  makeIndiaCity('balasore', 'Balasore', 'Odisha', 21.4934, 86.9135, ['OD']),

  // ============================================================================
  // PUNJAB & CHANDIGARH
  // ============================================================================
  makeIndiaCity('chandigarh', 'Chandigarh', 'Punjab & Chandigarh', 30.7333, 76.7794, ['Mohali', 'Panchkula', 'CH']),
  makeIndiaCity('ludhiana', 'Ludhiana', 'Punjab & Chandigarh', 30.901, 75.8573, ['PB']),
  makeIndiaCity('amritsar', 'Amritsar', 'Punjab & Chandigarh', 31.634, 74.8723, ['PB']),
  makeIndiaCity('jalandhar', 'Jalandhar', 'Punjab & Chandigarh', 31.326, 75.5762, ['PB']),
  makeIndiaCity('patiala', 'Patiala', 'Punjab & Chandigarh', 30.3398, 76.3869, ['PB']),
  makeIndiaCity('bathinda', 'Bathinda', 'Punjab & Chandigarh', 30.211, 74.9455, ['PB']),
  makeIndiaCity('pathankot', 'Pathankot', 'Punjab & Chandigarh', 32.2643, 75.6421, ['PB']),

  // ============================================================================
  // HARYANA
  // ============================================================================
  makeIndiaCity('ambala', 'Ambala', 'Haryana', 30.3782, 76.7767, ['HR']),
  makeIndiaCity('panipat', 'Panipat', 'Haryana', 29.3909, 76.9635, ['HR']),
  makeIndiaCity('karnal', 'Karnal', 'Haryana', 29.6857, 76.9905, ['HR']),
  makeIndiaCity('rohtak', 'Rohtak', 'Haryana', 28.8955, 76.6066, ['HR']),
  makeIndiaCity('hisar', 'Hisar', 'Haryana', 29.1492, 75.7217, ['HR']),
  makeIndiaCity('kurukshetra', 'Kurukshetra', 'Haryana', 29.9695, 76.8783, ['HR']),
  makeIndiaCity('sonipat', 'Sonipat', 'Haryana', 28.9931, 77.0151, ['HR']),

  // ============================================================================
  // UTTARAKHAND
  // ============================================================================
  makeIndiaCity('dehradun', 'Dehradun', 'Uttarakhand', 30.3165, 78.0322, ['UK']),
  makeIndiaCity('haridwar', 'Haridwar', 'Uttarakhand', 29.9457, 78.1642, ['UK']),
  makeIndiaCity('rishikesh', 'Rishikesh', 'Uttarakhand', 30.0869, 78.2676, ['UK']),
  makeIndiaCity('haldwani', 'Haldwani (Nainital)', 'Uttarakhand', 29.2183, 79.513, ['Nainital', 'UK']),
  makeIndiaCity('roorkee', 'Roorkee', 'Uttarakhand', 29.8543, 77.888, ['UK']),
  makeIndiaCity('badrinath', 'Badrinath', 'Uttarakhand', 30.7433, 79.4938, ['Chamoli', 'UK']),
  makeIndiaCity('kedarnath', 'Kedarnath (Rudraprayag)', 'Uttarakhand', 30.7346, 79.0669, ['Rudraprayag', 'UK']),

  // ============================================================================
  // HIMACHAL PRADESH
  // ============================================================================
  makeIndiaCity('shimla', 'Shimla', 'Himachal Pradesh', 31.1048, 77.1734, ['HP']),
  makeIndiaCity('dharamshala', 'Dharamshala (Kangra)', 'Himachal Pradesh', 32.219, 76.3234, ['Kangra', 'HP']),
  makeIndiaCity('mandi', 'Mandi', 'Himachal Pradesh', 31.7087, 76.932, ['HP']),
  makeIndiaCity('solan', 'Solan', 'Himachal Pradesh', 30.9045, 77.0967, ['HP']),
  makeIndiaCity('kullu', 'Kullu-Manali', 'Himachal Pradesh', 31.9579, 77.1095, ['Manali', 'HP']),

  // ============================================================================
  // JAMMU, KASHMIR & LADAKH
  // ============================================================================
  makeIndiaCity('jammu', 'Jammu', 'Jammu, Kashmir & Ladakh', 32.7266, 74.857, ['JK']),
  makeIndiaCity('srinagar', 'Srinagar', 'Jammu, Kashmir & Ladakh', 34.0837, 74.7973, ['Kashmir', 'JK']),
  makeIndiaCity('katra', 'Katra (Vaishno Devi)', 'Jammu, Kashmir & Ladakh', 32.9916, 74.9318, ['Vaishno Devi', 'JK']),
  makeIndiaCity('leh', 'Leh (Ladakh)', 'Jammu, Kashmir & Ladakh', 34.1526, 77.5771, ['Ladakh', 'LA']),

  // ============================================================================
  // JHARKHAND & CHHATTISGARH
  // ============================================================================
  makeIndiaCity('ranchi', 'Ranchi', 'Jharkhand', 23.3441, 85.3096, ['JH']),
  makeIndiaCity('jamshedpur', 'Jamshedpur', 'Jharkhand', 22.8046, 86.2029, ['Tatanagar', 'JH']),
  makeIndiaCity('dhanbad', 'Dhanbad', 'Jharkhand', 23.7957, 86.4304, ['JH']),
  makeIndiaCity('bokaro', 'Bokaro Steel City', 'Jharkhand', 23.6693, 86.1511, ['JH']),
  makeIndiaCity('deoghar', 'Deoghar (Baidyanath)', 'Jharkhand', 24.4852, 86.6948, ['Baidyanath', 'JH']),
  makeIndiaCity('raipur', 'Raipur', 'Chhattisgarh', 21.2514, 81.6296, ['CG']),
  makeIndiaCity('bhilai', 'Bhilai-Durg', 'Chhattisgarh', 21.1938, 81.3509, ['Durg', 'CG']),
  makeIndiaCity('bilaspur-cg', 'Bilaspur', 'Chhattisgarh', 22.0797, 82.1409, ['CG']),
  makeIndiaCity('korba', 'Korba', 'Chhattisgarh', 22.3595, 82.7501, ['CG']),

  // ============================================================================
  // ASSAM & NORTH-EAST INDIA
  // ============================================================================
  makeIndiaCity('guwahati', 'Guwahati', 'Assam & North-East', 26.1445, 91.7362, ['Kamakhya', 'AS']),
  makeIndiaCity('dibrugarh', 'Dibrugarh', 'Assam & North-East', 27.4728, 94.912, ['AS']),
  makeIndiaCity('silchar', 'Silchar', 'Assam & North-East', 24.8333, 92.7789, ['AS']),
  makeIndiaCity('jorhat', 'Jorhat', 'Assam & North-East', 26.7509, 94.2037, ['AS']),
  makeIndiaCity('agartala', 'Agartala (Tripura)', 'Assam & North-East', 23.8315, 91.2868, ['Tripura', 'TR']),
  makeIndiaCity('imphal', 'Imphal (Manipur)', 'Assam & North-East', 24.817, 93.9368, ['Manipur', 'MN']),
  makeIndiaCity('shillong', 'Shillong (Meghalaya)', 'Assam & North-East', 25.5788, 91.8933, ['Meghalaya', 'ML']),
  makeIndiaCity('aizawl', 'Aizawl (Mizoram)', 'Assam & North-East', 23.7271, 92.7176, ['Mizoram', 'MZ']),
  makeIndiaCity('kohima', 'Kohima (Nagaland)', 'Assam & North-East', 25.6751, 94.1086, ['Dimapur', 'Nagaland', 'NL']),
  makeIndiaCity('itanagar', 'Itanagar (Arunachal Pradesh)', 'Assam & North-East', 27.0844, 93.6053, ['Arunachal', 'AR']),
  makeIndiaCity('gangtok', 'Gangtok (Sikkim)', 'Assam & North-East', 27.3389, 88.6065, ['Sikkim', 'SK']),

  // ============================================================================
  // GOA & UNION TERRITORIES
  // ============================================================================
  makeIndiaCity('panaji', 'Panaji', 'Goa & Union Territories', 15.4909, 73.8278, ['Goa', 'Panjim', 'GA']),
  makeIndiaCity('margao', 'Margao', 'Goa & Union Territories', 15.2832, 73.9862, ['Madgaon', 'Goa', 'GA']),
  makeIndiaCity('puducherry', 'Puducherry', 'Goa & Union Territories', 11.9416, 79.8083, ['Pondicherry', 'PY']),
  makeIndiaCity('port-blair', 'Sri Vijaya Puram (Port Blair)', 'Goa & Union Territories', 11.6234, 92.7265, ['Port Blair', 'Andaman', 'AN']),
  makeIndiaCity('daman', 'Daman & Silvassa', 'Goa & Union Territories', 20.3974, 72.8328, ['Silvassa', 'DNHDD']),
  makeIndiaCity('kavaratti', 'Kavaratti (Lakshadweep)', 'Goa & Union Territories', 10.5593, 72.6358, ['Lakshadweep', 'LD']),

  // ============================================================================
  // INTERNATIONAL (GLOBAL / NRI)
  // ============================================================================
  makeGlobalCity('kathmandu', 'Kathmandu', '', 'Nepal', 27.7172, 85.324, 5.75, 'NPT +5:45', ['Pashupatinath']),
  makeGlobalCity('colombo', 'Colombo', '', 'Sri Lanka', 6.9271, 79.8612, 5.5, 'SLST +5:30'),
  makeGlobalCity('dubai', 'Dubai', '', 'UAE', 25.2048, 55.2708, 4, 'GST +4:00', ['Abu Dhabi']),
  makeGlobalCity('doha', 'Doha', '', 'Qatar', 25.2854, 51.531, 3, 'AST +3:00'),
  makeGlobalCity('singapore', 'Singapore', '', 'Singapore', 1.3521, 103.8198, 8, 'SGT +8:00'),
  makeGlobalCity('kuala-lumpur', 'Kuala Lumpur', '', 'Malaysia', 3.139, 101.6869, 8, 'MYT +8:00'),
  makeGlobalCity('london', 'London', '', 'UK', 51.5074, -0.1278, 0, 'GMT +0:00', ['United Kingdom']),
  makeGlobalCity('newyork', 'New York', 'NY', 'USA', 40.7128, -74.006, -5, 'EST -5:00', ['New Jersey', 'Edison', 'NYC']),
  makeGlobalCity('chicago', 'Chicago', 'IL', 'USA', 41.8781, -87.6298, -6, 'CST -6:00'),
  makeGlobalCity('dallas', 'Dallas', 'TX', 'USA', 32.7767, -96.797, -6, 'CST -6:00', ['Texas', 'Houston']),
  makeGlobalCity('atlanta', 'Atlanta', 'GA', 'USA', 33.749, -84.388, -5, 'EST -5:00'),
  makeGlobalCity('bayarea', 'San Francisco / Bay Area', 'CA', 'USA', 37.7749, -122.4194, -8, 'PST -8:00', ['San Jose', 'California']),
  makeGlobalCity('seattle', 'Seattle', 'WA', 'USA', 47.6062, -122.3321, -8, 'PST -8:00'),
  makeGlobalCity('toronto', 'Toronto', 'ON', 'Canada', 43.6532, -79.3832, -5, 'EST -5:00', ['Brampton']),
  makeGlobalCity('sydney', 'Sydney', 'NSW', 'Australia', -33.8688, 151.2093, 10, 'AEST +10:00'),
  makeGlobalCity('melbourne', 'Melbourne', 'VIC', 'Australia', -37.8136, 144.9631, 10, 'AEST +10:00'),
  makeGlobalCity('auckland', 'Auckland', '', 'New Zealand', -36.8485, 174.7633, 12, 'NZST +12:00'),
];

export function findBirthCityById(cityId?: string): BirthCityPreset {
  if (!cityId) return BIRTH_CITY_PRESETS.find((c) => c.id === 'hyderabad') || BIRTH_CITY_PRESETS[0];
  return (
    BIRTH_CITY_PRESETS.find((c) => c.id === cityId) ||
    BIRTH_CITY_PRESETS.find((c) => c.id === 'hyderabad') ||
    BIRTH_CITY_PRESETS[0]
  );
}

export function formatCoordinatesSummary(city: BirthCityPreset): string {
  const latDir = city.lat >= 0 ? 'N' : 'S';
  const lonDir = city.lon >= 0 ? 'E' : 'W';
  return `${Math.abs(city.lat).toFixed(2)}° ${latDir}, ${Math.abs(city.lon).toFixed(2)}° ${lonDir} · ${city.tzShort}`;
}
