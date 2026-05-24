# LocalHaven API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.localhaven.com/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Response Format

All API responses follow this format:
```json
{
  "message": "Success message or error description",
  "data": { /* response data */ },
  "status": 200,
  "timestamp": "2026-05-24T10:30:00Z"
}
```

---

## 🔐 Authentication Endpoints

### POST /auth/signup
Create a new user account

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "role": "guest" // or "host" or "both"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "data": {
    "userId": "user_123",
    "email": "john@example.com",
    "role": "guest"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Status Codes:**
- 201: User created successfully
- 400: Missing required fields
- 409: Email already exists

---

### POST /auth/login
User login

**Request:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "data": {
    "userId": "user_123",
    "email": "john@example.com",
    "role": "guest",
    "loyaltyPoints": 150
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 🏠 Listings Endpoints

### GET /listings
Get all listings with optional filters

**Query Parameters:**
```
?location=Tuscany
&minPrice=50
&maxPrice=150
&maxGuests=4
&allergies=vegetarian,vegan
&dietary=gluten-free
&verified=true
&sorted=rating
&page=1
&limit=20
```

**Response:**
```json
{
  "message": "Listings retrieved",
  "data": [
    {
      "id": "listing_123",
      "title": "Rustic Tuscan Villa",
      "hostName": "Maria Rossi",
      "location": "Tuscany, Italy",
      "price": 85,
      "rating": 4.9,
      "reviews": 24,
      "bedrooms": 3,
      "bathrooms": 2,
      "maxGuests": 6,
      "amenities": ["kitchen", "wifi", "garden"],
      "allergenFriendly": ["vegetarian", "vegan"],
      "hygieneCertified": true,
      "backgroundVerified": true,
      "languages": ["Italian", "English"]
    }
  ],
  "total": 45,
  "page": 1,
  "pages": 3
}
```

---

### GET /listings/:id
Get detailed listing information

**Response:**
```json
{
  "message": "Listing retrieved",
  "data": {
    "id": "listing_123",
    "title": "Rustic Tuscan Villa",
    "description": "Beautiful countryside home with authentic Italian cooking experiences",
    "host": {
      "id": "host_123",
      "name": "Maria Rossi",
      "bio": "Local chef with 20 years experience",
      "rating": 4.9,
      "reviewCount": 24,
      "languages": ["Italian", "English"],
      "specialties": ["Cooking", "Wine tasting", "Local tours"]
    },
    "images": ["url1", "url2", "url3"],
    "virtualTour": "url_to_virtual_tour",
    "location": "Tuscany, Italy",
    "coordinates": { "latitude": 43.1, "longitude": 12.2 },
    "accommodation": {
      "type": "entire_house",
      "bedrooms": 3,
      "bathrooms": 2,
      "maxGuests": 6,
      "amenities": ["kitchen", "wifi", "ac", "garden"],
      "kitchenEquipment": ["stove", "oven", "dishwasher"]
    },
    "pricing": {
      "nightly": 85,
      "currency": "USD",
      "minimumNights": 2,
      "seasonalAdjustment": 15
    },
    "availability": [
      { "startDate": "2026-06-01", "endDate": "2026-06-30", "available": true }
    ],
    "verification": {
      "hygieneCertified": true,
      "backgroundVerified": true,
      "homeVerified": true,
      "insuranceCoverage": true,
      "certificationDate": "2026-03-15",
      "expiryDate": "2027-03-15"
    },
    "allergenFriendly": ["vegetarian", "vegan", "gluten-free"],
    "reviews": [
      {
        "id": "review_123",
        "author": "Jane Smith",
        "rating": 5,
        "comment": "Wonderful experience!",
        "createdAt": "2026-05-10"
      }
    ],
    "averageRating": 4.9,
    "totalReviews": 24
  }
}
```

---

### POST /listings
Create a new listing (Host only)

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "title": "Cozy Mediterranean Home",
  "description": "Beautiful seaside property with authentic local experiences",
  "location": "Barcelona, Spain",
  "address": "123 Rambla Street, Barcelona",
  "type": "entire_house",
  "bedrooms": 2,
  "bathrooms": 1,
  "maxGuests": 4,
  "pricePerNight": 75,
  "minimumNights": 2,
  "amenities": ["kitchen", "wifi", "ac"],
  "allergenFriendly": ["vegetarian", "vegan"],
  "kitchenEquipment": ["stove", "oven"]
}
```

**Response:** 201 Created
```json
{
  "message": "Listing created successfully",
  "data": {
    "id": "listing_456",
    "title": "Cozy Mediterranean Home",
    "status": "pending_verification",
    "createdAt": "2026-05-24"
  }
}
```

---

### PUT /listings/:id
Update listing (Host only)

**Headers:** `Authorization: Bearer TOKEN`

**Request:** Same as POST /listings

**Response:** 200 OK

---

## 📅 Bookings Endpoints

### POST /bookings
Create a new booking

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "listingId": "listing_123",
  "checkinDate": "2026-06-15",
  "checkoutDate": "2026-06-18",
  "numberOfGuests": 3,
  "specialRequests": "Any additional information for the host",
  "dietaryRestrictions": ["vegetarian"],
  "allergies": ["peanuts"]
}
```

**Response:** 201 Created
```json
{
  "message": "Booking created successfully",
  "data": {
    "bookingId": "booking_789",
    "status": "pending_payment",
    "totalPrice": 255,
    "checkoutUrl": "https://stripe.com/pay/..."
  }
}
```

---

### GET /bookings/user/:userId
Get user's bookings

**Headers:** `Authorization: Bearer TOKEN`

**Response:**
```json
{
  "message": "Bookings retrieved",
  "data": [
    {
      "id": "booking_789",
      "listing": {
        "title": "Rustic Tuscan Villa",
        "image": "url",
        "hostName": "Maria Rossi"
      },
      "checkinDate": "2026-06-15",
      "checkoutDate": "2026-06-18",
      "status": "confirmed",
      "totalPrice": 255,
      "createdAt": "2026-05-24"
    }
  ]
}
```

---

### PUT /bookings/:id/cancel
Cancel a booking

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "reason": "Change of plans"
}
```

**Response:**
```json
{
  "message": "Booking cancelled",
  "data": {
    "bookingId": "booking_789",
    "refundAmount": 200,
    "refundStatus": "processing"
  }
}
```

---

## ⭐ Reviews Endpoints

### POST /reviews
Create a review for a completed booking

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "bookingId": "booking_789",
  "overallRating": 5,
  "cleanliness": 5,
  "communication": 5,
  "accuracy": 4,
  "location": 5,
  "value": 4,
  "foodQuality": 5,
  "hygieneRating": 5,
  "title": "Amazing experience!",
  "comment": "Maria was incredibly hospitable and the food was authentic...",
  "foodReview": {
    "allergyHandling": "Perfect",
    "freshness": 5,
    "variety": 5,
    "culturalAuthenticity": 5
  }
}
```

**Response:** 201 Created
```json
{
  "message": "Review created successfully",
  "data": {
    "reviewId": "review_456",
    "status": "published"
  }
}
```

---

### GET /listings/:id/reviews
Get reviews for a listing

**Query Parameters:**
```
?sorted=recent
&limit=10
&page=1
```

**Response:**
```json
{
  "message": "Reviews retrieved",
  "data": [
    {
      "id": "review_123",
      "author": "Jane Smith",
      "rating": 5,
      "comment": "Wonderful experience!",
      "verified": true,
      "createdAt": "2026-05-10"
    }
  ],
  "averageRating": 4.8,
  "totalReviews": 24
}
```

---

## 🔍 Verification Endpoints

### POST /host/verification/hygiene
Submit hygiene certification

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "checklistItems": {
    "separateCuttingBoards": true,
    "properStorage": true,
    "safeWaterSystem": true,
    "pestControl": true,
    "regularCleaning": true,
    "allergenManagement": true
  },
  "photoProofs": [
    "url_to_kitchen_photo",
    "url_to_fridge_photo"
  ],
  "notes": "Kitchen recently inspected and certified"
}
```

**Response:** 201 Created
```json
{
  "message": "Hygiene verification submitted",
  "data": {
    "verificationId": "verify_123",
    "status": "pending_review"
  }
}
```

---

### POST /host/verification/background
Initiate background check

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "firstName": "Maria",
  "lastName": "Rossi",
  "dateOfBirth": "1985-03-15",
  "documentType": "passport",
  "documentNumber": "ABC123456"
}
```

**Response:** 201 Created
```json
{
  "message": "Background check initiated",
  "data": {
    "referenceId": "bg_check_789",
    "status": "processing",
    "estimatedCompletion": "24-48 hours"
  }
}
```

---

### GET /host/verification/status/:hostId
Get verification status

**Response:**
```json
{
  "message": "Verification status retrieved",
  "data": {
    "hostId": "host_123",
    "verifications": {
      "background": {
        "status": "verified",
        "completedDate": "2026-05-01",
        "validUntil": "2027-05-01"
      },
      "hygiene": {
        "status": "pending",
        "submittedDate": "2026-05-20"
      },
      "home": {
        "status": "verified",
        "verifiedDate": "2026-04-15"
      },
      "insurance": {
        "status": "active",
        "expiryDate": "2027-06-30"
      }
    },
    "overallStatus": "verified"
  }
}
```

---

## 🎓 Experiences Endpoints

### GET /experiences
Get all experiences

**Query Parameters:**
```
?location=Tuscany
?category=cooking
?maxPrice=100
?page=1
?limit=20
```

**Response:**
```json
{
  "message": "Experiences retrieved",
  "data": [
    {
      "id": "exp_123",
      "title": "Italian Pasta Making Class",
      "host": {
        "name": "Maria Rossi",
        "rating": 4.9
      },
      "category": "cooking",
      "duration": 180,
      "maxGuests": 6,
      "pricePerGuest": 45,
      "location": "Tuscany, Italy",
      "languages": ["Italian", "English"],
      "vegetarianOption": true,
      "veganOption": true
    }
  ],
  "total": 12
}
```

---

### POST /experiences
Create an experience (Host only)

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "title": "Traditional Pasta Making",
  "description": "Learn to make authentic Italian pasta from scratch",
  "category": "cooking",
  "duration": 180,
  "maxGuests": 6,
  "minGuests": 2,
  "pricePerGuest": 45,
  "schedule": [
    {
      "date": "2026-06-15",
      "startTime": "10:00",
      "endTime": "13:00"
    }
  ],
  "location": "Kitchen in my home",
  "vegetarianOption": true,
  "veganOption": false,
  "allergenFriendly": ["gluten-free"],
  "languagesSpoken": ["Italian", "English"]
}
```

**Response:** 201 Created

---

## 👤 User Profile Endpoints

### GET /users/:id/profile
Get user profile

**Response:**
```json
{
  "message": "User profile retrieved",
  "data": {
    "id": "user_123",
    "name": "Maria Rossi",
    "email": "maria@example.com",
    "bio": "Local chef passionate about sharing authentic cuisine",
    "phone": "+39 123 456 7890",
    "location": "Tuscany, Italy",
    "languages": ["Italian", "English", "Spanish"],
    "profilePicture": "url",
    "verified": true,
    "role": "host",
    "rating": 4.9,
    "reviewCount": 24,
    "totalBookings": 45,
    "memberSince": "2024-01-15"
  }
}
```

---

### PUT /users/:id/profile
Update user profile

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "bio": "Updated bio",
  "phone": "+39 123 456 7890",
  "languages": ["Italian", "English"],
  "location": "Tuscany, Italy"
}
```

**Response:** 200 OK

---

## 💳 Payment Endpoints

### POST /payments/create-intent
Create Stripe payment intent

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "bookingId": "booking_789",
  "amount": 25500, // cents
  "currency": "usd"
}
```

**Response:**
```json
{
  "message": "Payment intent created",
  "data": {
    "clientSecret": "pi_xxx_secret_xxx",
    "publishableKey": "pk_test_xxx"
  }
}
```

---

### POST /payments/confirm
Confirm payment

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "paymentIntentId": "pi_xxx",
  "bookingId": "booking_789"
}
```

**Response:**
```json
{
  "message": "Payment confirmed",
  "data": {
    "confirmationId": "conf_123",
    "status": "succeeded",
    "amount": 25500
  }
}
```

---

## 💬 Messaging Endpoints

### POST /messages
Send a message

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "recipientId": "user_456",
  "subject": "Question about the listing",
  "body": "Can you accommodate vegetarian meals?",
  "bookingId": "booking_789" // optional
}
```

**Response:** 201 Created

---

### GET /messages/user/:userId
Get user's messages

**Headers:** `Authorization: Bearer TOKEN`

**Response:**
```json
{
  "message": "Messages retrieved",
  "data": {
    "conversations": [
      {
        "id": "conv_123",
        "participantId": "user_456",
        "participantName": "Maria Rossi",
        "lastMessage": "Can you accommodate vegetarian meals?",
        "lastMessageTime": "2026-05-24T10:30:00Z",
        "unreadCount": 2
      }
    ]
  }
}
```

---

## 🎁 Loyalty Endpoints

### GET /users/:id/loyalty
Get loyalty information

**Response:**
```json
{
  "message": "Loyalty info retrieved",
  "data": {
    "loyaltyPoints": 450,
    "tier": "silver",
    "tierBenefits": [
      "5% discount on all bookings",
      "Priority customer support",
      "Early access to new listings"
    ],
    "pointsToNextTier": 300,
    "recentTransactions": [
      { "type": "earned", "points": 100, "source": "booking", "date": "2026-05-20" }
    ]
  }
}
```

---

### POST /users/:id/loyalty/redeem
Redeem loyalty points

**Headers:** `Authorization: Bearer TOKEN`

**Request:**
```json
{
  "rewardId": "reward_123",
  "pointsToUse": 100
}
```

**Response:**
```json
{
  "message": "Reward redeemed",
  "data": {
    "discountCode": "LOYALTY100",
    "discountAmount": 15,
    "validUntil": "2026-06-24"
  }
}
```

---

## 🔍 Search & Filter

### GET /search
Advanced search with filters

**Query Parameters:**
```
?q=pasta
?location=Tuscany
?type=cooking
?priceMin=30
?priceMax=100
?rating=4.5
?allergies=vegetarian,vegan
?dietary=gluten-free
?language=English
```

**Response:**
```json
{
  "message": "Search results",
  "data": {
    "listings": [...],
    "experiences": [...],
    "hosts": [...]
  },
  "total": 25
}
```

---

## Error Responses

### Common Error Codes

**400 Bad Request**
```json
{
  "error": "Bad Request",
  "message": "Missing required field: email"
}
```

**401 Unauthorized**
```json
{
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

**403 Forbidden**
```json
{
  "error": "Forbidden",
  "message": "You don't have permission to perform this action"
}
```

**404 Not Found**
```json
{
  "error": "Not Found",
  "message": "Listing not found"
}
```

**409 Conflict**
```json
{
  "error": "Conflict",
  "message": "Email already registered"
}
```

**500 Internal Server Error**
```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred"
}
```

---

## Rate Limiting

All endpoints are rate limited:
- **Public endpoints:** 100 requests per hour
- **Authenticated endpoints:** 1000 requests per hour
- **Payment endpoints:** 10 requests per minute

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1234567890
```

---

## Webhook Events

Webhook events are sent to configured endpoint:

### booking.created
```json
{
  "event": "booking.created",
  "data": { /* booking data */ }
}
```

### payment.succeeded
```json
{
  "event": "payment.succeeded",
  "data": { /* payment data */ }
}
```

### review.created
```json
{
  "event": "review.created",
  "data": { /* review data */ }
}
```

---

**API Version:** 1.0.0  
**Last Updated:** May 2026
