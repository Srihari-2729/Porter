import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-bike',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './bike.component.html',
  styleUrls: ['./bike.component.css']
})
export class BikeComponent {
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
  showPickupOverlay = false;
  showDropOverlay = false;

  pickupDetails = { doorNo: '', street: '', area: '', city: '' };
  dropDetails = { doorNo: '', street: '', area: '', city: '' };


  locations = [
    'Banjara Hills', 'Hitech City', 'Gachibowli', 'Secunderabad',
    'Miyapur', 'Kukatpally', 'Ameerpet', 'LB Nagar', 'Malkajgiri', 'Begumpet'
  ];

  fareMatrix: any = {
  'Banjara Hills': { 'Hitech City': 100, 'Gachibowli': 150, 'Secunderabad': 120, 'Miyapur': 180, 'Kukatpally': 200, 'Ameerpet': 130, 'LB Nagar': 170, 'Malkajgiri': 160, 'Begumpet': 140 },
  'Hitech City': { 'Banjara Hills': 100, 'Gachibowli': 80, 'Secunderabad': 140, 'Miyapur': 150, 'Kukatpally': 180, 'Ameerpet': 110, 'LB Nagar': 200, 'Malkajgiri': 160, 'Begumpet': 170 },
  'Gachibowli': { 'Banjara Hills': 150, 'Hitech City': 80, 'Secunderabad': 130, 'Miyapur': 170, 'Kukatpally': 160, 'Ameerpet': 140, 'LB Nagar': 180, 'Malkajgiri': 150, 'Begumpet': 190 },
  'Secunderabad': { 'Banjara Hills': 120, 'Hitech City': 140, 'Gachibowli': 130, 'Miyapur': 160, 'Kukatpally': 180, 'Ameerpet': 150, 'LB Nagar': 170, 'Malkajgiri': 140, 'Begumpet': 160 },
  'Miyapur': { 'Banjara Hills': 180, 'Hitech City': 150, 'Gachibowli': 170, 'Secunderabad': 160, 'Kukatpally': 120, 'Ameerpet': 140, 'LB Nagar': 110, 'Malkajgiri': 130, 'Begumpet': 150 },
  'Kukatpally': { 'Banjara Hills': 200, 'Hitech City': 180, 'Gachibowli': 160, 'Secunderabad': 180, 'Miyapur': 120, 'Ameerpet': 110, 'LB Nagar': 140, 'Malkajgiri': 100, 'Begumpet': 130 },
  'Ameerpet': { 'Banjara Hills': 130, 'Hitech City': 110, 'Gachibowli': 140, 'Secunderabad': 150, 'Miyapur': 140, 'Kukatpally': 110, 'LB Nagar': 120, 'Malkajgiri': 100, 'Begumpet': 130 },
  'LB Nagar': { 'Banjara Hills': 170, 'Hitech City': 200, 'Gachibowli': 180, 'Secunderabad': 170, 'Miyapur': 110, 'Kukatpally': 140, 'Ameerpet': 120, 'Malkajgiri': 90, 'Begumpet': 100 },
  'Malkajgiri': { 'Banjara Hills': 160, 'Hitech City': 160, 'Gachibowli': 150, 'Secunderabad': 140, 'Miyapur': 130, 'Kukatpally': 100, 'Ameerpet': 100, 'LB Nagar': 90, 'Begumpet': 120 },
  'Begumpet': { 'Banjara Hills': 140, 'Hitech City': 170, 'Gachibowli': 190, 'Secunderabad': 160, 'Miyapur': 150, 'Kukatpally': 130, 'Ameerpet': 130, 'LB Nagar': 100, 'Malkajgiri': 120 }
};


  constructor(private router: Router,private authService: AuthService) {}

  openOverlay(type: string): void {
    if (type === 'pickup') this.showPickupOverlay = true;
    else this.showDropOverlay = true;
  }


  closeOverlay(type: string): void {
    if (type === 'pickup') this.showPickupOverlay = false;
    else this.showDropOverlay = false;
  }

  savePickup(): void {
    this.pickup = `${this.pickupDetails.doorNo}, ${this.pickupDetails.street}, ${this.pickupDetails.area}, ${this.pickupDetails.city}`;
    this.showPickupOverlay = false;
  }

  saveDrop(): void {
    this.drop = `${this.dropDetails.doorNo}, ${this.dropDetails.street}, ${this.dropDetails.area}, ${this.dropDetails.city}`;
    this.showDropOverlay = false;
  }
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

  submitBooking(form: any, event: Event) {
  event.preventDefault();

  // 🔍 Check if form is valid before proceeding
  if (!form.valid) {
    form.control.markAllAsTouched(); // highlight all invalid fields
    return; // stop submission
  }

  const pickup = this.pickup;
  const drop = this.drop;

  // Calculate fare
  if (this.fareMatrix[pickup] && this.fareMatrix[pickup][drop] !== undefined) {
    this.price = this.fareMatrix[pickup][drop];
  } else if (this.fareMatrix[drop] && this.fareMatrix[drop][pickup] !== undefined) {
    this.price = this.fareMatrix[drop][pickup]; // reverse route
  } else {
    this.price = 200; // default fare
  }

  // Navigate to BikeFareComponent with booking details
  this.router.navigate(['/bike-fare'], {
    queryParams: {
      pickup: this.pickup,
      drop: this.drop,
      name: this.name,
      phone: this.phone,
      description: this.description,
      price: this.price
    }
  });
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
