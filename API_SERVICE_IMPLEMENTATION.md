# Complete API Service Implementation

## Installation

First, install Axios for HTTP requests:

```bash
npm install axios
```

## Complete Service Layer Files

### 1. `/src/services/api.ts`

```typescript
import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

interface ApiError {
  success: false;
  error: string;
  message: string;
}

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 30000, // 30 seconds
    });

    // Request interceptor - Add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor - Handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError<ApiError>) => {
        if (error.response) {
          // Server responded with error
          const status = error.response.status;
          
          if (status === 401) {
            // Unauthorized - clear auth and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
          } else if (status === 403) {
            console.error('Forbidden - insufficient permissions');
          } else if (status === 404) {
            console.error('Resource not found');
          } else if (status >= 500) {
            console.error('Server error');
          }
        } else if (error.request) {
          // Request made but no response
          console.error('Network error - no response received');
        } else {
          // Something else happened
          console.error('Request error:', error.message);
        }
        
        return Promise.reject(error);
      }
    );
  }

  // Generic GET request
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.get<ApiResponse<T>>(url, config);
    return response.data;
  }

  // Generic POST request
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.post<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  // Generic PUT request
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.put<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  // Generic PATCH request
  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.patch<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  // Generic DELETE request
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.delete<ApiResponse<T>>(url, config);
    return response.data;
  }

  // Upload file
  async upload<T>(url: string, file: File, onProgress?: (progress: number) => void): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.client.post<ApiResponse<T>>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(progress);
        }
      },
    });

    return response.data;
  }
}

export const apiService = new ApiService();
```

### 2. `/src/services/auth.service.ts`

```typescript
import { apiService } from './api';

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'user' | 'admin';
}

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
}

interface AuthResponse {
  user: User;
  token: string;
}

export const authService = {
  async login(credentials: LoginRequest) {
    return apiService.post<AuthResponse>('/auth/login', credentials);
  },

  async register(data: RegisterRequest) {
    return apiService.post<AuthResponse>('/auth/register', data);
  },

  async logout() {
    return apiService.post<void>('/auth/logout');
  },

  async forgotPassword(email: string) {
    return apiService.post<void>('/auth/forgot-password', { email });
  },

  async resetPassword(token: string, newPassword: string) {
    return apiService.post<void>('/auth/reset-password', { token, newPassword });
  },

  async verifyEmail(token: string) {
    return apiService.post<void>('/auth/verify-email', { token });
  },

  async getCurrentUser() {
    return apiService.get<User>('/auth/me');
  },

  async updateProfile(data: Partial<User>) {
    return apiService.put<User>('/auth/profile', data);
  },

  async changePassword(oldPassword: string, newPassword: string) {
    return apiService.post<void>('/auth/change-password', { oldPassword, newPassword });
  },
};
```

### 3. `/src/services/medicine.service.ts`

```typescript
import { apiService } from './api';
import { Medicine, Alternative, Review } from '../types/medicine';

interface PaginationParams {
  page?: number;
  limit?: number;
}

interface MedicineSearchParams extends PaginationParams {
  search?: string;
  category?: string;
  prescription?: boolean;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: 'price' | 'name' | 'rating';
  sortOrder?: 'asc' | 'desc';
}

interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

interface MedicinePrice {
  pharmacy: {
    id: string;
    name: string;
    address: string;
    phone: string;
  };
  price: number;
  discount: number;
  finalPrice: number;
  inStock: boolean;
}

export const medicineService = {
  // Search medicines
  async searchMedicines(params: MedicineSearchParams) {
    return apiService.get<PaginatedResponse<Medicine>>('/medicines', { params });
  },

  // Get medicine by ID
  async getMedicineById(id: string) {
    return apiService.get<Medicine>(`/medicines/${id}`);
  },

  // Get alternatives for a medicine
  async getAlternatives(medicineId: string) {
    return apiService.get<Alternative[]>(`/medicines/${medicineId}/alternatives`);
  },

  // Get prices across pharmacies
  async getMedicinePrices(medicineId: string) {
    return apiService.get<MedicinePrice[]>(`/medicines/${medicineId}/prices`);
  },

  // Get reviews for a medicine
  async getMedicineReviews(medicineId: string, params?: PaginationParams) {
    return apiService.get<PaginatedResponse<Review>>(`/medicines/${medicineId}/reviews`, { params });
  },

  // Create review
  async createReview(medicineId: string, rating: number, comment: string) {
    return apiService.post<Review>(`/medicines/${medicineId}/reviews`, { rating, comment });
  },

  // Update review
  async updateReview(medicineId: string, reviewId: string, rating: number, comment: string) {
    return apiService.put<Review>(`/medicines/${medicineId}/reviews/${reviewId}`, { rating, comment });
  },

  // Delete review
  async deleteReview(medicineId: string, reviewId: string) {
    return apiService.delete<void>(`/medicines/${medicineId}/reviews/${reviewId}`);
  },

  // Admin: Create medicine
  async createMedicine(data: Omit<Medicine, 'id' | 'createdAt' | 'updatedAt'>) {
    return apiService.post<Medicine>('/medicines', data);
  },

  // Admin: Update medicine
  async updateMedicine(id: string, data: Partial<Medicine>) {
    return apiService.put<Medicine>(`/medicines/${id}`, data);
  },

  // Admin: Delete medicine
  async deleteMedicine(id: string) {
    return apiService.delete<void>(`/medicines/${id}`);
  },

  // Get categories
  async getCategories() {
    return apiService.get<string[]>('/medicines/categories');
  },

  // Get medicine statistics
  async getStatistics() {
    return apiService.get<{
      totalMedicines: number;
      totalCategories: number;
      averagePrice: number;
      totalReviews: number;
    }>('/medicines/statistics');
  },
};
```

### 4. `/src/services/pharmacy.service.ts`

```typescript
import { apiService } from './api';
import { Pharmacy } from '../types/pharmacy';

interface PharmacySearchParams {
  latitude?: number;
  longitude?: number;
  radius?: number; // in kilometers
  isOpen?: boolean;
  page?: number;
  limit?: number;
}

interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export const pharmacyService = {
  // Get all pharmacies with filters
  async getPharmacies(params?: PharmacySearchParams) {
    return apiService.get<PaginatedResponse<Pharmacy>>('/pharmacies', { params });
  },

  // Get nearby pharmacies
  async getNearbyPharmacies(latitude: number, longitude: number, radius: number = 5) {
    return apiService.get<Pharmacy[]>('/pharmacies/nearby', {
      params: { latitude, longitude, radius },
    });
  },

  // Get pharmacy by ID
  async getPharmacyById(id: string) {
    return apiService.get<Pharmacy>(`/pharmacies/${id}`);
  },

  // Get pharmacy inventory
  async getPharmacyInventory(pharmacyId: string) {
    return apiService.get<{
      medicineId: string;
      medicineName: string;
      price: number;
      discount: number;
      finalPrice: number;
      inStock: boolean;
      quantity: number;
    }[]>(`/pharmacies/${pharmacyId}/inventory`);
  },

  // Admin: Create pharmacy
  async createPharmacy(data: Omit<Pharmacy, 'id' | 'createdAt' | 'updatedAt'>) {
    return apiService.post<Pharmacy>('/pharmacies', data);
  },

  // Admin: Update pharmacy
  async updatePharmacy(id: string, data: Partial<Pharmacy>) {
    return apiService.put<Pharmacy>(`/pharmacies/${id}`, data);
  },

  // Admin: Delete pharmacy
  async deletePharmacy(id: string) {
    return apiService.delete<void>(`/pharmacies/${id}`);
  },

  // Admin: Update pharmacy inventory
  async updateInventory(
    pharmacyId: string,
    medicineId: string,
    price: number,
    discount: number,
    inStock: boolean,
    quantity: number
  ) {
    return apiService.put<void>(`/pharmacies/${pharmacyId}/inventory/${medicineId}`, {
      price,
      discount,
      inStock,
      quantity,
    });
  },
};
```

### 5. `/src/services/reminder.service.ts`

```typescript
import { apiService } from './api';

export interface MedicationReminder {
  id: string;
  userId: string;
  medicineName: string;
  dosage: string;
  frequency: 'once' | 'twice' | 'thrice' | 'four-times';
  times: string[];
  startDate: string;
  endDate?: string;
  instructions?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

interface CreateReminderRequest {
  medicineName: string;
  dosage: string;
  frequency: 'once' | 'twice' | 'thrice' | 'four-times';
  times: string[];
  startDate: string;
  endDate?: string;
  instructions?: string;
}

interface UpdateReminderRequest extends Partial<CreateReminderRequest> {
  active?: boolean;
}

export const reminderService = {
  // Get all reminders for current user
  async getReminders() {
    return apiService.get<MedicationReminder[]>('/reminders');
  },

  // Get active reminders
  async getActiveReminders() {
    return apiService.get<MedicationReminder[]>('/reminders?active=true');
  },

  // Get reminder by ID
  async getReminderById(id: string) {
    return apiService.get<MedicationReminder>(`/reminders/${id}`);
  },

  // Create new reminder
  async createReminder(data: CreateReminderRequest) {
    return apiService.post<MedicationReminder>('/reminders', data);
  },

  // Update reminder
  async updateReminder(id: string, data: UpdateReminderRequest) {
    return apiService.put<MedicationReminder>(`/reminders/${id}`, data);
  },

  // Delete reminder
  async deleteReminder(id: string) {
    return apiService.delete<void>(`/reminders/${id}`);
  },

  // Toggle reminder active status
  async toggleReminder(id: string) {
    return apiService.patch<MedicationReminder>(`/reminders/${id}/toggle`, {});
  },

  // Get reminders for today
  async getTodayReminders() {
    return apiService.get<{
      reminder: MedicationReminder;
      nextDose: string;
      timeUntilNextDose: number; // minutes
    }[]>('/reminders/today');
  },

  // Mark reminder as taken
  async markAsTaken(reminderId: string, takenAt: string) {
    return apiService.post<void>(`/reminders/${reminderId}/taken`, { takenAt });
  },

  // Get reminder history
  async getReminderHistory(reminderId: string) {
    return apiService.get<{
      id: string;
      reminderId: string;
      takenAt: string;
      scheduledFor: string;
      status: 'taken' | 'missed' | 'skipped';
    }[]>(`/reminders/${reminderId}/history`);
  },
};
```

### 6. `/src/services/analytics.service.ts`

```typescript
import { apiService } from './api';

interface DateRange {
  startDate: string;
  endDate: string;
}

export const analyticsService = {
  // Get user statistics
  async getUserStatistics() {
    return apiService.get<{
      totalSearches: number;
      totalOrders: number;
      totalSavings: number;
      averageDiscount: number;
      mostSearchedCategory: string;
    }>('/analytics/user/statistics');
  },

  // Get search history
  async getSearchHistory(params?: DateRange & { limit?: number }) {
    return apiService.get<{
      id: string;
      searchQuery: string;
      category?: string;
      resultsCount: number;
      timestamp: string;
    }[]>('/analytics/search-history', { params });
  },

  // Get order history
  async getOrderHistory(params?: DateRange & { limit?: number }) {
    return apiService.get<{
      id: string;
      medicineId: string;
      medicineName: string;
      pharmacyId: string;
      pharmacyName: string;
      price: number;
      discount: number;
      finalPrice: number;
      orderDate: string;
      status: string;
    }[]>('/analytics/order-history', { params });
  },

  // Get savings over time
  async getSavingsOverTime(params?: DateRange) {
    return apiService.get<{
      date: string;
      savings: number;
      orders: number;
    }[]>('/analytics/savings-over-time', { params });
  },

  // Admin: Get dashboard analytics
  async getAdminDashboard() {
    return apiService.get<{
      totalUsers: number;
      totalMedicines: number;
      totalPharmacies: number;
      totalOrders: number;
      revenue: number;
      topMedicines: Array<{ id: string; name: string; orderCount: number }>;
      topPharmacies: Array<{ id: string; name: string; orderCount: number }>;
      userGrowth: Array<{ date: string; count: number }>;
      categoryDistribution: Array<{ category: string; count: number }>;
    }>('/analytics/admin/dashboard');
  },
};
```

### 7. `/src/services/notification.service.ts`

```typescript
import { apiService } from './api';

export interface Notification {
  id: string;
  userId: string;
  type: 'reminder' | 'order' | 'system' | 'promotion';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export const notificationService = {
  // Get all notifications
  async getNotifications() {
    return apiService.get<Notification[]>('/notifications');
  },

  // Get unread notifications
  async getUnreadNotifications() {
    return apiService.get<Notification[]>('/notifications?read=false');
  },

  // Mark notification as read
  async markAsRead(id: string) {
    return apiService.patch<void>(`/notifications/${id}/read`, {});
  },

  // Mark all notifications as read
  async markAllAsRead() {
    return apiService.patch<void>('/notifications/read-all', {});
  },

  // Delete notification
  async deleteNotification(id: string) {
    return apiService.delete<void>(`/notifications/${id}`);
  },

  // Get notification preferences
  async getPreferences() {
    return apiService.get<{
      emailNotifications: boolean;
      smsNotifications: boolean;
      pushNotifications: boolean;
      reminderNotifications: boolean;
      promotionalNotifications: boolean;
    }>('/notifications/preferences');
  },

  // Update notification preferences
  async updatePreferences(preferences: {
    emailNotifications?: boolean;
    smsNotifications?: boolean;
    pushNotifications?: boolean;
    reminderNotifications?: boolean;
    promotionalNotifications?: boolean;
  }) {
    return apiService.put<void>('/notifications/preferences', preferences);
  },

  // Subscribe to push notifications
  async subscribeToPush(subscription: PushSubscription) {
    return apiService.post<void>('/notifications/push/subscribe', {
      subscription: subscription.toJSON(),
    });
  },

  // Unsubscribe from push notifications
  async unsubscribeFromPush() {
    return apiService.post<void>('/notifications/push/unsubscribe', {});
  },
};
```

## Usage Examples

### Example 1: Login Component

```typescript
import { useState } from 'react';
import { authService } from '../services/auth.service';
import { toast } from 'sonner';

export function LoginExample() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.login({ email, password });
      
      if (response.success) {
        // Store token and user
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        toast.success('Login successful!');
        // Navigate to dashboard
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      {/* Form fields */}
    </form>
  );
}
```

### Example 2: Medicine Search Component

```typescript
import { useState, useEffect } from 'react';
import { medicineService } from '../services/medicine.service';
import { Medicine } from '../types/medicine';
import { toast } from 'sonner';

export function MedicineSearchExample() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchMedicines = async () => {
      setLoading(true);
      try {
        const response = await medicineService.searchMedicines({
          search: searchQuery,
          page: 1,
          limit: 20,
        });

        if (response.success) {
          setMedicines(response.data.items);
        }
      } catch (error: any) {
        toast.error('Failed to fetch medicines');
      } finally {
        setLoading(false);
      }
    };

    if (searchQuery) {
      const debounce = setTimeout(fetchMedicines, 500);
      return () => clearTimeout(debounce);
    }
  }, [searchQuery]);

  return (
    <div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search medicines..."
      />
      
      {loading && <div>Loading...</div>}
      
      <div>
        {medicines.map((medicine) => (
          <div key={medicine.id}>{medicine.name}</div>
        ))}
      </div>
    </div>
  );
}
```

### Example 3: Create Reminder Component

```typescript
import { useState } from 'react';
import { reminderService } from '../services/reminder.service';
import { toast } from 'sonner';

export function CreateReminderExample() {
  const [formData, setFormData] = useState({
    medicineName: '',
    dosage: '',
    frequency: 'twice' as const,
    times: ['09:00', '21:00'],
    startDate: new Date().toISOString().split('T')[0],
    instructions: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await reminderService.createReminder(formData);
      
      if (response.success) {
        toast.success('Reminder created successfully!');
        // Reset form or navigate
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create reminder');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
}
```

## Error Handling

Create `/src/utils/errorHandler.ts`:

```typescript
import { AxiosError } from 'axios';
import { toast } from 'sonner';

interface ApiError {
  success: false;
  error: string;
  message: string;
  details?: any;
}

export function handleApiError(error: unknown) {
  if (error instanceof AxiosError) {
    const apiError = error.response?.data as ApiError;
    
    if (apiError?.message) {
      toast.error(apiError.message);
    } else if (error.message) {
      toast.error(error.message);
    } else {
      toast.error('An unexpected error occurred');
    }
  } else if (error instanceof Error) {
    toast.error(error.message);
  } else {
    toast.error('An unexpected error occurred');
  }
}
```

## Type Definitions

Create `/src/types/medicine.ts`:

```typescript
export interface Medicine {
  id: string;
  name: string;
  brand: string;
  genericName: string;
  saltComposition: string[];
  price: number;
  isPrescriptionRequired: boolean;
  category: string;
  dosage: string;
  packaging: string;
  manufacturer: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Alternative {
  id: string;
  originalMedicine: Medicine;
  alternativeMedicine: Medicine;
  savingsPercent: number;
  savingsAmount: number;
}

export interface Review {
  id: string;
  medicineId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}
```

Create `/src/types/pharmacy.ts`:

```typescript
export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  distance?: number;
  isOpen: boolean;
  openingHours: string;
  ratings: number;
  createdAt: string;
  updatedAt: string;
}
```
