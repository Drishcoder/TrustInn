/**
 * LocalHaven Database Schema
 * MongoDB Collections and Models
 */

// ============= USER COLLECTION =============
db.users.insertMany([{
    _id: ObjectId,
    name: String,
    email: String,
    password: String, // bcrypt hashed
    role: String, // 'guest', 'host', 'both', 'admin'
    phone: String,
    profilePicture: String, // S3 URL
    bio: String,
    
    // Host specific fields
    location: String,
    languages: [String],
    specialties: [String], // ['Cooking', 'Wine tasting', 'Local tours']
    
    // User preferences
    allergies: [ObjectId], // References to allergies collection
    dietaryPreferences: [ObjectId], // References to dietary preferences
    
    // Account status
    verified: Boolean,
    backgroundChecked: Boolean,
    emailVerified: Boolean,
    phoneVerified: Boolean,
    
    // Loyalty & Business
    loyaltyPoints: Number,
    totalSpent: Number,
    totalEarned: Number,
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date,
    lastLogin: Date
}]);

// ============= LISTINGS COLLECTION =============
db.listings.insertMany([{
    _id: ObjectId,
    hostId: ObjectId, // Reference to users collection
    title: String,
    description: String,
    location: String,
    address: String,
    coordinates: {
        type: String,
        coordinates: [Number, Number] // [longitude, latitude]
    },
    
    // Accommodation details
    type: String, // 'entire_house', 'apartment', 'private_room', 'shared_room'
    bedrooms: Number,
    bathrooms: Number,
    maxGuests: Number,
    
    // Pricing
    pricePerNight: Number,
    currency: String, // 'USD', 'EUR', etc.
    seasonalAdjustment: Number, // Percentage
    minimumNights: Number,
    
    // Media
    images: [String], // S3 URLs
    videoUrl: String, // S3 URL
    virtualTourUrl: String,
    
    // Amenities
    amenities: [String], // ['wifi', 'ac', 'kitchen', 'parking', 'garden']
    
    // Dietary & Allergy Friendly
    allergenFriendly: [String], // ['vegetarian', 'vegan', 'gluten-free']
    kitchenEquipment: [String],
    
    // Verification & Safety
    hygieneCertified: Boolean,
    backgroundVerified: Boolean,
    homeVerified: Boolean,
    insuranceCoverage: Boolean,
    insuranceProvider: String,
    insurancePolicyNumber: String,
    
    // Hygiene checklist
    hygieneChecklist: {
        separateCuttingBoards: Boolean,
        properStorage: Boolean,
        safeWaterSystem: Boolean,
        pestControl: Boolean,
        regularCleaning: Boolean,
        allergenManagement: Boolean,
        lastInspectionDate: Date
    },
    
    // Home safety
    safetyFeatures: {
        secureLocks: Boolean,
        fireExtinguisher: Boolean,
        smokeAlarms: Boolean,
        firstAidKit: Boolean,
        emergencyNumbers: String
    },
    
    // Availability
    availability: [{
        startDate: Date,
        endDate: Date,
        available: Boolean
    }],
    
    // Reviews & Rating
    averageRating: Number,
    totalReviews: Number,
    
    // Status
    status: String, // 'active', 'inactive', 'pending_verification', 'suspended'
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date,
    lastPublished: Date
}]);

// ============= BOOKINGS COLLECTION =============
db.bookings.insertMany([{
    _id: ObjectId,
    listingId: ObjectId,
    guestId: ObjectId,
    hostId: ObjectId,
    
    // Dates
    checkinDate: Date,
    checkoutDate: Date,
    numberOfNights: Number,
    numberOfGuests: Number,
    
    // Pricing
    pricePerNight: Number,
    totalPrice: Number,
    serviceFee: Number,
    taxes: Number,
    platformCommission: Number,
    hostEarnings: Number,
    
    // Special requirements
    dietaryRestrictions: [String],
    allergies: [String],
    specialRequests: String,
    
    // Payment
    paymentStatus: String, // 'pending', 'completed', 'refunded', 'failed'
    paymentMethod: String, // 'stripe', 'paypal', etc.
    stripePaymentIntentId: String,
    
    // Booking status
    status: String, // 'pending', 'confirmed', 'completed', 'cancelled'
    cancellationReason: String,
    cancellationDate: Date,
    refundAmount: Number,
    
    // Communication
    messages: [{
        senderId: ObjectId,
        message: String,
        timestamp: Date
    }],
    
    // Verification
    guestVerified: Boolean,
    hostConfirmed: Boolean,
    checkInConfirmed: Boolean,
    checkOutConfirmed: Boolean,
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date
}]);

// ============= REVIEWS COLLECTION =============
db.reviews.insertMany([{
    _id: ObjectId,
    bookingId: ObjectId,
    listingId: ObjectId,
    authorId: ObjectId, // Guest or Host writing review
    recipientId: ObjectId, // Host or Guest being reviewed
    
    // Rating & Comments
    overallRating: Number, // 1-5
    cleanliness: Number,
    communication: Number,
    accuracy: Number,
    location: Number,
    value: Number,
    foodQuality: Number,
    hygieneRating: Number,
    
    // Text review
    title: String,
    comment: String,
    
    // Food-specific review
    foodReview: {
        allergyHandling: String,
        freshness: Number,
        variety: Number,
        culturalAuthenticity: Number
    },
    
    // Verification
    verified: Boolean, // Only verified bookings can leave reviews
    hostResponse: {
        comment: String,
        respondedAt: Date
    },
    
    // Moderation
    flagged: Boolean,
    flagReason: String,
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date
}]);

// ============= EXPERIENCES COLLECTION =============
db.experiences.insertMany([{
    _id: ObjectId,
    hostId: ObjectId,
    
    // Details
    title: String,
    description: String,
    category: String, // 'cooking', 'tours', 'crafts', 'festivals', 'farming'
    
    // Scheduling
    duration: Number, // minutes
    maxGuests: Number,
    minGuests: Number,
    schedule: [{
        date: Date,
        startTime: String, // 'HH:MM'
        endTime: String,
        spotsAvailable: Number
    }],
    
    // Location
    location: String,
    address: String,
    
    // Pricing
    pricePerGuest: Number,
    currency: String,
    
    // Content
    images: [String],
    videoUrl: String,
    
    // Dietary considerations
    vegetarianOption: Boolean,
    veganOption: Boolean,
    allergenFriendly: [String],
    
    // Languages
    languagesSpoken: [String],
    
    // Reviews & Rating
    averageRating: Number,
    totalBookings: Number,
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date
}]);

// ============= HOST VERIFICATION COLLECTION =============
db.hostverifications.insertMany([{
    _id: ObjectId,
    hostId: ObjectId,
    
    // Background check
    backgroundCheck: {
        status: String, // 'pending', 'completed', 'approved', 'rejected'
        provider: String, // 'checkr', 'instakash'
        checkReference: String,
        completedDate: Date,
        validUntil: Date
    },
    
    // Home verification
    homeVerification: {
        status: String,
        verificationDate: Date,
        verifiedBy: ObjectId, // Admin who verified
        photos: [String], // S3 URLs
        videoProof: String,
        location: String,
        notes: String
    },
    
    // Hygiene certification
    hygieneCertification: {
        status: String,
        certificationDate: Date,
        expiryDate: Date,
        certificateUrl: String,
        provider: String, // Local health department, etc.
        checklistScore: Number
    },
    
    // Insurance
    insurance: {
        status: String, // 'active', 'inactive', 'expired'
        provider: String,
        policyNumber: String,
        coverageAmount: Number,
        expiryDate: Date,
        certificateUrl: String
    },
    
    // Timestamps
    createdAt: Date,
    lastVerifiedAt: Date,
    nextVerificationDue: Date
}]);

// ============= ALLERGIES COLLECTION =============
db.allergies.insertMany([{
    _id: ObjectId,
    name: String, // 'Peanuts', 'Shellfish', 'Milk'
    severity: String, // 'low', 'medium', 'high'
    symptoms: [String],
    commonInFoods: [String],
    managementTips: [String],
    created_at: Date
}]);

// ============= DIETARY PREFERENCES COLLECTION =============
db.dietarypreferences.insertMany([{
    _id: ObjectId,
    name: String, // 'Vegetarian', 'Vegan', 'Gluten-free'
    description: String,
    commonRestrictions: [String],
    certifications: [String]
}]);

// ============= PAYMENTS COLLECTION =============
db.payments.insertMany([{
    _id: ObjectId,
    bookingId: ObjectId,
    userId: ObjectId,
    
    // Payment details
    amount: Number,
    currency: String,
    paymentMethod: String, // 'stripe', 'paypal'
    
    // Stripe specifics
    stripePaymentIntentId: String,
    stripeChargeId: String,
    
    // Status
    status: String, // 'pending', 'succeeded', 'failed', 'refunded'
    
    // Transaction details
    description: String,
    metadata: Object,
    
    // Refund
    refunded: Boolean,
    refundAmount: Number,
    refundReason: String,
    refundDate: Date,
    
    // Timestamps
    createdAt: Date,
    processedAt: Date
}]);

// ============= MESSAGES COLLECTION =============
db.messages.insertMany([{
    _id: ObjectId,
    conversationId: ObjectId,
    senderId: ObjectId,
    recipientId: ObjectId,
    
    // Message content
    subject: String,
    body: String,
    
    // Related to
    bookingId: ObjectId,
    listingId: ObjectId,
    
    // Status
    read: Boolean,
    readAt: Date,
    
    // Attachments
    attachments: [{
        url: String,
        type: String,
        size: Number
    }],
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date
}]);

// ============= LOYALTY COLLECTION =============
db.loyalty.insertMany([{
    _id: ObjectId,
    userId: ObjectId,
    
    // Points
    currentPoints: Number,
    totalPointsEarned: Number,
    totalPointsRedeemed: Number,
    
    // Tier
    tier: String, // 'bronze', 'silver', 'gold', 'platinum'
    tierProgress: Number, // Percentage
    tierBenefits: [String],
    
    // History
    transactions: [{
        type: String, // 'earned', 'redeemed'
        points: Number,
        source: String, // 'booking', 'referral', 'review'
        description: String,
        date: Date
    }],
    
    // Rewards redeemed
    redeemedRewards: [{
        rewardId: ObjectId,
        pointsUsed: Number,
        discount: Number,
        appliedTo: ObjectId, // Booking ID
        redeemedAt: Date
    }],
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date,
    lastActivityDate: Date
}]);

// ============= DISPUTES COLLECTION =============
db.disputes.insertMany([{
    _id: ObjectId,
    bookingId: ObjectId,
    claimantId: ObjectId,
    respondentId: ObjectId,
    
    // Dispute details
    type: String, // 'allergen_incident', 'hygiene_complaint', 'payment_issue'
    title: String,
    description: String,
    
    // Evidence
    evidence: [{
        type: String, // 'photo', 'video', 'medical_report'
        url: String,
        uploadedAt: Date
    }],
    
    // Resolution
    status: String, // 'open', 'in_review', 'resolved', 'escalated'
    resolution: String,
    compensationAmount: Number,
    resolvedBy: ObjectId, // Admin ID
    resolvedAt: Date,
    
    // Timestamps
    createdAt: Date,
    updatedAt: Date
}]);

// ============= INDICES FOR PERFORMANCE =============
// Users
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });

// Listings
db.listings.createIndex({ hostId: 1 });
db.listings.createIndex({ location: 1 });
db.listings.createIndex({ 'coordinates': '2dsphere' });
db.listings.createIndex({ status: 1 });

// Bookings
db.bookings.createIndex({ guestId: 1 });
db.bookings.createIndex({ hostId: 1 });
db.bookings.createIndex({ listingId: 1 });
db.bookings.createIndex({ checkinDate: 1, checkoutDate: 1 });
db.bookings.createIndex({ status: 1 });

// Reviews
db.reviews.createIndex({ listingId: 1 });
db.reviews.createIndex({ authorId: 1 });
db.reviews.createIndex({ bookingId: 1 }, { unique: true });

// Messages
db.messages.createIndex({ conversationId: 1 });
db.messages.createIndex({ senderId: 1 });
db.messages.createIndex({ recipientId: 1 });
db.messages.createIndex({ read: 1 });

// Loyalty
db.loyalty.createIndex({ userId: 1 }, { unique: true });

// Timestamps (for cleanup/archiving)
db.bookings.createIndex({ createdAt: 1 });
db.reviews.createIndex({ createdAt: 1 });

// Full text search
db.listings.createIndex({ title: 'text', description: 'text', location: 'text' });
