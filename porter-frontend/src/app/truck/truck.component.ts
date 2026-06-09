import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-truck',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './truck.component.html',
  styleUrls: ['./truck.component.css']
})
export class TruckComponent {
  pickup: string = '';
  drop: string = '';
  name: string = '';
  phone: string = '';
  description: string = '';
  price: number = 0;

  menuOpen = false;
  loggedIn: boolean = false;
  user:any = null;
  profileOpen = false;
  showProfile = false;

  activeTab: string = 'Light';

 lightVehicles = [
  { name: '3 Wheeler', capacity: 650, price: 161, imageSrc: 'img2.png', type: 'Light' },
  { name: 'Tata Ace', capacity: 750, price: 218, imageSrc: 'img1.png', type: 'Light' }
];

heavyVehicles = [
  { name: 'Tata 407', price: 350, imageSrc: 'https://nest-platform-assets.porter.in/Pickup_8ft_cd75c39294/Pickup_8ft_cd75c39294.svg', type: 'Heavy', capacity: 1000 },
  { name: 'Mahindra', price: 400, imageSrc: 'https://nest-platform-assets.porter.in/Tata_407_42a7c08fd5/Tata_407_42a7c08fd5.svg', type: 'Heavy', capacity: 1200 },
  { name: 'Eicher 10ft', price: 420, imageSrc: 'https://nest-platform-assets.porter.in/Tata_407_42a7c08fd5/Tata_407_42a7c08fd5.svg', type: 'Heavy', capacity: 1500 },
  { name: 'Tata LPT', price: 450, imageSrc: 'https://nest-platform-assets.porter.in/Pickup_9ft_4bad1ac2c1/Pickup_9ft_4bad1ac2c1.svg', type: 'Heavy', capacity: 1800 }
];



  get currentVehicles() {
    return this.activeTab === 'Light' ? this.lightVehicles : this.heavyVehicles;
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  locations = [
    'Banjara Hills', 'Hitech City', 'Gachibowli', 'Secunderabad',
    'Miyapur', 'Kukatpally', 'Ameerpet', 'LB Nagar', 'Malkajgiri', 'Begumpet'
  ];

  fareMatrix: any = {
    'Banjara Hills': { 'Hitech City': 500, 'Gachibowli': 600 },
    'Hitech City': { 'Banjara Hills': 500, 'Gachibowli': 400 },
    'Gachibowli': { 'Banjara Hills': 600, 'Hitech City': 400 },
    'Secunderabad': { 'Banjara Hills': 450, 'Hitech City': 550 },
    'Miyapur': { 'LB Nagar': 600, 'Begumpet': 700 },
    'Kukatpally': { 'Ameerpet': 500, 'Malkajgiri': 400 },
  };

  constructor(private router: Router, private http: HttpClient, private authService: AuthService) {}

  ngOnInit() {
    // Subscribe to login state changes
    this.authService.loggedIn$.subscribe(status => {
      this.loggedIn = status;
      if (status) {
        this.loadProfile();
      } else {
        this.user = null;
        this.showProfile = false;
      }
    });

    // Initial login state
    this.loggedIn = this.authService.isLoggedIn();
    if (this.loggedIn) {
      this.loadProfile();
    }
  }


  logout() {
    this.authService.logout();
    this.profileOpen = false;
    this.router.navigate(['/']); // stay on homepage
    this.showProfile = false;
  }

  loadProfile() {
    this.authService.getProfile().subscribe({
      next: (res) => {
        this.user = res;  // store user details
      },
      error: (err) => {
        console.error('Failed to fetch profile:', err);
        // maybe token expired → logout
        this.logout();
      }
    });
  }

  toggleProfile() {
    this.profileOpen = !this.profileOpen;
  }

  // Method to handle tab switching

  submitBooking(form: any) {
  if (form.invalid) {
    return; // stop and show validation messages
  }

  const token = localStorage.getItem('access_token');
  if (this.fareMatrix[this.pickup] && this.fareMatrix[this.pickup][this.drop]) {
    this.price = this.fareMatrix[this.pickup][this.drop];
  } else {
    this.price = 1000;
  }

  const queryParams = {
    pickup: this.pickup,
    drop: this.drop,
    name: this.name,
    phone: this.phone,
    description: this.description,
    price: this.price
  };

  this.router.navigate(['/truck-fare'], { queryParams });
}

  faqs = [
    {
      question: "What is Porter App?",
      answer: [
        "Porter is a leading logistics service provider offering a wide range of transportation solutions. With Porter, you can deliver goods reliably. With its vast operations in 22 Indian cities, including Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Ahmedabad, Pune, Surat, Jaipur, and Kolkata, Porter makes deliveries easy.",
        "Looking for on-demand delivery services for business or personal needs? Transport your goods and consignments via a mini-truck, tempo, or two-wheeler. Reliable moving of your goods is now just a click away. Download Porter now!",
        "In its 10 years of operation, Porter has transformed logistics, handling everything from small items (e.g., a pin) to large moves (e.g., relocating a penthouse). Key offerings include:",
        "On-demand goods transport services via Trucks and Two-Wheelers: From commercial goods to personal goods, our on-demand vehicles offer seamless, cost-effective, and reliable delivery solutions. Choose from mini trucks, tempos, EVs, and two-wheelers to transport goods effortlessly across the city—anytime, anywhere.",
        "Porter Enterprise: A complete logistics partner for businesses, offering smart solutions for bulk transportation, distribution, and supply chain management.",
        "Porter Packers & Movers: Professional packing and moving services designed for hassle-free relocation of homes.",
        "Porter Intercity Courier Services: Reliable and timely parcel delivery via surface or air to 19,000+ pin codes, catering to both individuals and businesses with a focus on speed and security."
      ],
      open: false
    },
    {
      question: "How do I use Porter App?",
      answer: [
        "Follow these simple steps to start leveraging hassle-free goods transportation services from Porter:",
        "1. Download the Porter app",
        "2. Choose the service you want to use",
        "3. Select your pick-up and drop location",
        "4. Add any extra stops, if applicable",
        "5. Choose the most appropriate vehicle type as per your requirements (2-wheeler, three-wheeler, or trucks)",
        "6. Select the type of goods you’re sending",
        "7. Choose your payment method",
        "8. Click on “Book Now” and your vehicle is on its way!"
      ],
      open: false
    },
    {
      question: "How do I book a tempo/mini truck/bike or intercity courier services online from the Porter app?",
      answer: [
        "Get reliable and affordable logistics services from the Porter app by following these steps:",
        "1. Sign in to the Porter app",
        "2. Choose the service you want - trucks, 2-wheeler, or intercity courier services",
        "3. Set your pick-up and drop-off location",
        "4. Browse through the list of available vehicles (Tata Ace, Pickup 8ft, 2-wheeler, etc.) and pick the one that suits your moving needs",
        "5. Enter a few additional details, apply coupons to get exciting discounts, and confirm your booking",
        "6. Sit back and relax - our verified driver partners will do the rest."
      ],
      open: false
    },
    {
      question: "Does Porter transport between cities?",
      answer: [
        "With Porter Intercity Courier Service, you can choose to send courier and parcels across India to 19,000+ pin codes via surface or air. All at economical rates."
      ],
      open: false
    },
    {
      question: "What are the items that are prohibited by Porter?",
      answer: [
        "Pornographic material, dry ice, human corpses, organs or body parts, flammable items (firecrackers, oil cans, adhesives, paint cans), explosives, fire extinguishers, alcohol, tobacco, medicines, drugs, contraband, narcotics, psychotropic substances, poisonous goods, passports, antiques, works of art, high-capacity batteries, corrosive items, radioactive material, fragile items, highly perishable food items, LEDs, LCDs, plasma, OLED, and other electronics, livestock, pets, perishable goods, platinum, gold, silver, jewelry, sensitive documents, gambling devices, lottery tickets, hazardous or biomedical waste, and other prohibited items."
      ],
      open: false
    },
    {
      question: "What are the charges for goods transportation services by truck and two-wheelers?",
      answer: [
        "The charges are based on the number of kilometres travelled, the type of vehicle chosen, and this differs from locality to locality. You can check the estimate tab on the Porter website to get an exact idea of your final fare. Alternatively, the final fare amount is determined when making the booking on the app."
      ],
      open: false
    }
  ];

  toggleFaq(faq: any) {
    faq.open = !faq.open;
  }
}
