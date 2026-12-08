
import { useState, useRef, useEffect } from 'react';
import './Dashboard.css';

const equipmentImages = {
  'Canon DSLR Camera': 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700',
  Laptop: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700',
  Projector: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=700',
  Tripod: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=700',
  Speaker: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700',
  Drone: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=700',
  'Wireless Microphone': 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=700',
  'LED Ring Light': 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=700',
  'DJ Sound System': 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=700',
  'Power Drill Machine': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700'
};

function Dashboard() {
  const [equipment, setEquipment] = useState([]);
  const [showEquipment, setShowEquipment] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');
  // USER MANAGEMENT
const [users, setUsers] = useState([]);
const [usersLoading, setUsersLoading] = useState(false);
const [showUsers, setShowUsers] = useState(false);
const [userSearch, setUserSearch] = useState('');
const [userRoleFilter, setUserRoleFilter] = useState('ALL');
// ADD NEW USER
const [showAddUser, setShowAddUser] = useState(false);
const [newUserName, setNewUserName] = useState('');
const [newUserEmail, setNewUserEmail] = useState('');
const [newUserPassword, setNewUserPassword] = useState('');
const [newUserPhone, setNewUserPhone] = useState('');
const [newUserRole, setNewUserRole] = useState('CUSTOMER');
const [creatingUser, setCreatingUser] = useState(false);
// ADMIN: ADD EQUIPMENT
const [showAddEquipment, setShowAddEquipment] = useState(false);
const [newEquipmentName, setNewEquipmentName] = useState('');
const [newEquipmentDescription, setNewEquipmentDescription] = useState('');
const [newEquipmentCategoryId, setNewEquipmentCategoryId] = useState('');
const [newEquipmentDailyRate, setNewEquipmentDailyRate] = useState('');
const [newEquipmentDeposit, setNewEquipmentDeposit] = useState('');
const [newEquipmentQuantity, setNewEquipmentQuantity] = useState('');
const [addingEquipment, setAddingEquipment] = useState(false);
const addEquipmentFormRef = useRef(null);

useEffect(() => {
  if (showAddEquipment) {
    addEquipmentFormRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }
}, [showAddEquipment]);
// ADMIN: EDIT EQUIPMENT
const [editingEquipmentId, setEditingEquipmentId] = useState(null);
const [editEquipmentName, setEditEquipmentName] = useState('');
const [editEquipmentDescription, setEditEquipmentDescription] = useState('');
const [editEquipmentCategoryId, setEditEquipmentCategoryId] = useState('');
const [editEquipmentDailyRate, setEditEquipmentDailyRate] = useState('');
const [editEquipmentDeposit, setEditEquipmentDeposit] = useState('');
const [editEquipmentQuantity, setEditEquipmentQuantity] = useState('');
const [updatingEquipment, setUpdatingEquipment] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [pendingBookings, setPendingBookings] = useState([]);
  const [pendingLoading, setPendingLoading] = useState(false);
  const [approvingId, setApprovingId] = useState(null);
  const [showPending, setShowPending] = useState(false);

  const [myBookings, setMyBookings] = useState([]);
  const [myBookingsLoading, setMyBookingsLoading] = useState(false);
  const [showMyBookings, setShowMyBookings] = useState(false);

  const [myPayments, setMyPayments] = useState([]);
  const [paymentsLoading, setPaymentsLoading] = useState(false);
  const [showPayments, setShowPayments] = useState(false);
  // ADMIN: ALL PAYMENT RECORDS
const [adminPayments, setAdminPayments] = useState([]);
const [adminPaymentsLoading, setAdminPaymentsLoading] = useState(false);
const [showAdminPayments, setShowAdminPayments] = useState(false);

  const [myRefunds, setMyRefunds] = useState([]);
  const [refundsLoading, setRefundsLoading] = useState(false);
  const [showRefunds, setShowRefunds] = useState(false);

  // INVENTORY STAFF: EQUIPMENT RETURN AND INSPECTION
  const [issuedEquipment, setIssuedEquipment] = useState([]);
  const [issuedLoading, setIssuedLoading] = useState(false);
  const [showIssuedEquipment, setShowIssuedEquipment] = useState(false);
  const [returningIssueId, setReturningIssueId] = useState(null);
  const [returnConditions, setReturnConditions] = useState({});
  const [returnDamageCharges, setReturnDamageCharges] = useState({});
  const [returnedIssues, setReturnedIssues] = useState([]);
  const [inspectionNotes, setInspectionNotes] = useState('');
  const [inspectionDamage, setInspectionDamage] = useState('0');
  const [inspectionMissing, setInspectionMissing] = useState('0');
  const [inspectionLoading, setInspectionLoading] = useState(false);
  const [selectedReturnedIssue, setSelectedReturnedIssue] = useState(null);
  const [completedInspectionIds, setCompletedInspectionIds] = useState([]);

  // APPROVED BOOKINGS AND EQUIPMENT ISSUE
  const [approvedBookings, setApprovedBookings] = useState([]);
  const [approvedBookingsLoading, setApprovedBookingsLoading] = useState(false);
  const [showApprovedBookings, setShowApprovedBookings] = useState(false);
  const [issuingBookingId, setIssuingBookingId] = useState(null);
  const [issueConditions, setIssueConditions] = useState({});

  // SECTION REFERENCES FOR AUTOMATIC SCROLLING
  const equipmentRef = useRef(null);
  const pendingRef = useRef(null);
  const bookingsRef = useRef(null);
  const paymentsRef = useRef(null);
  const refundsRef = useRef(null);
  const usersRef = useRef(null);
  const issuedRef = useRef(null);

  // COMMON SMOOTH SCROLL FUNCTION
  const scrollToSection = (sectionRef) => {
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 200);
  };

  const savedUser = localStorage.getItem('equiprentUser');
  const user = savedUser ? JSON.parse(savedUser) : {};
  const role = String(user.role || '').toUpperCase();

  const isAdmin = role === 'ADMIN';
  const isManager = role === 'RENTAL_MANAGER';
  const isInventoryStaff = role === 'INVENTORY_STAFF';
  const canHandleReturns = isAdmin || isInventoryStaff;
  const isStaff = isAdmin || isManager || isInventoryStaff;
  const token = localStorage.getItem('equiprentToken');
  // FILTER USERS BY NAME, EMAIL OR ROLE
const filteredUsers = users.filter(user => {
  const searchText = userSearch.toLowerCase();

  const matchesSearch =
    (user.name || '').toLowerCase().includes(searchText) ||
    (user.email || '').toLowerCase().includes(searchText) ||
    (user.role || '').toLowerCase().includes(searchText);

  const matchesRole =
    userRoleFilter === 'ALL' || user.role === userRoleFilter;

  return matchesSearch && matchesRole;
});
// DELETE USER
const handleDeleteUser = async (userId, userName) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete ${userName}?`
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `http://localhost:8080/api/users/${userId}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Unable to delete user.');
    }

    alert('User deleted successfully!');

    await fetchUsers();

  } catch (error) {
    alert(error.message);
  }
};
// ADMIN: CREATE NEW USER
const handleCreateUser = async (e) => {
  e.preventDefault();

  if (!newUserName.trim() || !newUserEmail.trim() || !newUserPassword.trim()) {
    alert('Please fill all required fields.');
    return;
  }

  setCreatingUser(true);

  try {
    const response = await fetch('http://localhost:8080/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        name: newUserName.trim(),
        email: newUserEmail.trim(),
        password: newUserPassword,
        phone: newUserPhone.trim(),
        role: newUserRole
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || data.error || 'Unable to create user.');
    }

    alert('New user created successfully!');

    setNewUserName('');
    setNewUserEmail('');
    setNewUserPassword('');
    setNewUserPhone('');
    setNewUserRole('CUSTOMER');
    setShowAddUser(false);

    await fetchUsers();

  } catch (error) {
    alert(error.message);
  } finally {
    setCreatingUser(false);
  }
};
  // FETCH ALL USERS FOR ADMIN
const fetchUsers = async () => {
  setUsersLoading(true);
  setError('');

  try {
    const response = await fetch(
      'http://localhost:8080/api/users',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json().catch(() => []);

    if (!response.ok) {
      throw new Error(
        data?.message || data?.error || 'Unable to load users.'
      );
    }

    setUsers(Array.isArray(data) ? data : []);
    setShowUsers(true);
    setTimeout(() => {
  usersRef.current?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}, 300);

  } catch (error) {
    setError(error.message);
  } finally {
    setUsersLoading(false);
  }
};

  const fetchEquipment = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/equipment', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Unable to load equipment.');
      }

      const data = await response.json();
      setEquipment(data);
      setShowEquipment(true);
      scrollToSection(equipmentRef);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  // ADMIN: ADD NEW EQUIPMENT
const addEquipment = async () => {
  setAddingEquipment(true);
  setError('');

  try {
    const response = await fetch('http://localhost:8080/api/equipment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        name: newEquipmentName,
        description: newEquipmentDescription,
        categoryId: newEquipmentCategoryId
          ? Number(newEquipmentCategoryId)
          : null,
        dailyRate: Number(newEquipmentDailyRate),
        depositAmount: Number(newEquipmentDeposit),
        totalQuantity: Number(newEquipmentQuantity),
        availableQuantity: Number(newEquipmentQuantity)
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data?.message || data?.error || 'Unable to add equipment.'
      );
    }

    setNewEquipmentName('');
    setNewEquipmentDescription('');
    setNewEquipmentCategoryId('');
    setNewEquipmentDailyRate('');
    setNewEquipmentDeposit('');
    setNewEquipmentQuantity('');
    setShowAddEquipment(false);

    await fetchEquipment();

  } catch (error) {
    setError(error.message);
  } finally {
    setAddingEquipment(false);
  }
};
// ADMIN: EDIT EXISTING EQUIPMENT
const updateEquipment = async (item) => {
  setEditingEquipmentId(item.id);
  setEditEquipmentName(item.name || '');
  setEditEquipmentDescription(item.description || '');
  setEditEquipmentCategoryId(item.categoryId ?? '');
  setEditEquipmentDailyRate(item.dailyRate ?? '');
  setEditEquipmentDeposit(item.depositAmount ?? '');
  setEditEquipmentQuantity(item.totalQuantity ?? '');
};

// ADMIN: SAVE EQUIPMENT CHANGES
const saveEquipmentChanges = async () => {
  setUpdatingEquipment(true);
  setError('');

  try {
    const response = await fetch(
      `http://localhost:8080/api/equipment/${editingEquipmentId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: editEquipmentName,
          description: editEquipmentDescription,
          categoryId: editEquipmentCategoryId
            ? Number(editEquipmentCategoryId)
            : null,
          dailyRate: Number(editEquipmentDailyRate),
          depositAmount: Number(editEquipmentDeposit),
          totalQuantity: Number(editEquipmentQuantity),
          availableQuantity: Number(editEquipmentQuantity)
        })
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data?.message || data?.error || 'Unable to update equipment.'
      );
    }

    setEditingEquipmentId(null);
    await fetchEquipment();

  } catch (error) {
    setError(error.message);
  } finally {
    setUpdatingEquipment(false);
  }
};
// ADMIN: DELETE EQUIPMENT
const deleteEquipment = async (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this equipment?'
  );

  if (!confirmed) return;

  setError('');

  try {
    const response = await fetch(
      `http://localhost:8080/api/equipment/${id}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(
        data?.message || data?.error || 'Unable to delete equipment.'
      );
    }

    await fetchEquipment();

  } catch (error) {
    setError(error.message);
  }
};

  const fetchPendingBookings = async () => {
    setPendingLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:8080/api/bookings/pending',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json().catch(() => []);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || 'Unable to load pending bookings.'
        );
      }

      setPendingBookings(Array.isArray(data) ? data : []);
      setShowPending(true);
      scrollToSection(pendingRef);
    } catch (error) {
      setError(error.message);
    } finally {
      setPendingLoading(false);
    }
  };
  // FETCH APPROVED BOOKINGS FOR INVENTORY STAFF
  const fetchApprovedBookings = async () => {
    setApprovedBookingsLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:8080/api/bookings/approved',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json().catch(() => []);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || 'Unable to load approved bookings.'
        );
      }

      setApprovedBookings(Array.isArray(data) ? data : []);
      setShowApprovedBookings(true);
      setTimeout(() => {
  document.querySelector('.equipment-list')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}, 300);
    } catch (error) {
      setError(error.message);
    } finally {
      setApprovedBookingsLoading(false);
    }
  };
    // ISSUE EQUIPMENT TO CUSTOMER
  const handleIssueEquipment = async (booking, item) => {
    const conditionKey = `${booking.id}-${item.equipmentId}`;
    const conditionAtIssue = issueConditions[conditionKey]?.trim();

    if (!conditionAtIssue) {
      alert('Please enter equipment condition before issuing.');
      return;
    }

    if (!user.id) {
      alert('Staff information not found. Please login again.');
      return;
    }

    setIssuingBookingId(booking.id);

    try {
      const response = await fetch(
        'http://localhost:8080/api/equipment-issues',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            bookingId: booking.id,
            equipmentId: item.equipmentId,
            quantity: item.quantity,
            issuedBy: user.id,
            conditionAtIssue
          })
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || 'Equipment issue failed.'
        );
      }

      alert(`Equipment successfully issued for Booking #${booking.id}!`);

      setIssueConditions(prev => ({
        ...prev,
        [conditionKey]: ''
      }));

      await fetchApprovedBookings();
      await fetchIssuedEquipment();
      setTimeout(() => {
  document.querySelector('.equipment-list:last-of-type')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}, 500);

    } catch (error) {
      alert(error.message);
    } finally {
      setIssuingBookingId(null);
    }
  };
  // LOAD EQUIPMENT THAT HAS BEEN ISSUED AND IS STILL OUT
  const fetchIssuedEquipment = async () => {
    setIssuedLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:8080/api/equipment-issues/issued',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await response.json().catch(() => []);

      if (!response.ok) {
        throw new Error(data?.message || data?.error || 'Unable to load issued equipment.');
      }

      setIssuedEquipment(Array.isArray(data) ? data : []);
      setShowIssuedEquipment(true);
      scrollToSection(issuedRef);
    } catch (error) {
      setError(error.message);
    } finally {
      setIssuedLoading(false);
    }
  };

  // MARK AN ISSUED ITEM AS RETURNED
  const handleMarkReturned = async (issue) => {
    const conditionAtReturn = returnConditions[issue.id]?.trim();
    const damageCharges = Number(returnDamageCharges[issue.id] || 0);

    if (!conditionAtReturn) {
      alert('Please enter the equipment condition at return.');
      return;
    }
    if (!Number.isFinite(damageCharges) || damageCharges < 0) {
      alert('Damage charges cannot be negative.');
      return;
    }
    if (!user.id) {
      alert('Staff information not found. Please login again.');
      return;
    }

    setReturningIssueId(issue.id);
    try {
      const response = await fetch('http://localhost:8080/api/equipment-returns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          issueId: issue.id,
          bookingId: issue.bookingId,
          equipmentId: issue.equipmentId,
          quantity: issue.quantity,
          returnedBy: user.id,
          conditionAtReturn,
          damageCharges
        })
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.message || data?.error || 'Equipment return could not be saved.');
      }

      const returnedRecord = { ...issue, returnRecord: data, conditionAtReturn, damageCharges };
      setReturnedIssues(prev => [returnedRecord, ...prev.filter(item => item.id !== issue.id)]);
      setIssuedEquipment(prev => prev.filter(item => item.id !== issue.id));
      setSelectedReturnedIssue(returnedRecord);
      setInspectionNotes(conditionAtReturn);
      setInspectionDamage(String(damageCharges));
      setInspectionMissing('0');
      alert(`Equipment for Booking #${issue.bookingId} marked as returned. Complete its inspection below.`);
    } catch (error) {
      alert(error.message);
    } finally {
      setReturningIssueId(null);
    }
  };

  // SAVE INSPECTION; BACKEND CALCULATES THE FINAL REFUND
  const handleCompleteInspection = async () => {
    if (!selectedReturnedIssue) return;
    const damageCharge = Number(inspectionDamage || 0);
    const missingItemCharge = Number(inspectionMissing || 0);

    if (!inspectionNotes.trim()) {
      alert('Please enter inspection condition notes.');
      return;
    }
    if (!Number.isFinite(damageCharge) || !Number.isFinite(missingItemCharge) || damageCharge < 0 || missingItemCharge < 0) {
      alert('Inspection charges must be valid non-negative amounts.');
      return;
    }

    setInspectionLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/return-inspections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          bookingId: selectedReturnedIssue.bookingId,
          conditionNotes: inspectionNotes.trim(),
          damageCharge,
          missingItemCharge
        })
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.message || data?.error || 'Inspection could not be completed.');
      }

      setCompletedInspectionIds(prev => [...prev, selectedReturnedIssue.id]);
      setReturnedIssues(prev =>
  prev.filter(item => item.id !== selectedReturnedIssue.id)
);
      setTimeout(() => {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: 'smooth'
  });
}, 300);
      setSelectedReturnedIssue(null);
      setInspectionNotes('');
      setInspectionDamage('0');
      setInspectionMissing('0');
      alert(`Inspection completed! Final refund: ₹${data.finalRefund ?? '0.00'}`);
    } catch (error) {
      alert(error.message);
    } finally {
      setInspectionLoading(false);
    }
  };

  const fetchMyBookings = async () => {
    setMyBookingsLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:8080/api/bookings/my',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json().catch(() => []);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || 'Unable to load your bookings.'
        );
      }

      setMyBookings(Array.isArray(data) ? data : []);
      setShowMyBookings(true);
      scrollToSection(bookingsRef);
    } catch (error) {
      setError(error.message);
    } finally {
      setMyBookingsLoading(false);
    }
  };

  // FETCH CUSTOMER PAYMENTS
  const fetchMyPayments = async () => {
    setPaymentsLoading(true);
    setError('');

    try {
      const bookingsResponse = await fetch(
        'http://localhost:8080/api/bookings/my',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      

      const bookingsData = await bookingsResponse.json().catch(() => []);

      if (!bookingsResponse.ok) {
        throw new Error(
          bookingsData?.message ||
          bookingsData?.error ||
          'Unable to load your bookings.'
        );
      }

      const bookings = Array.isArray(bookingsData) ? bookingsData : [];

      const paymentResults = await Promise.all(
        bookings.map(async (booking) => {
          const response = await fetch(
            `http://localhost:8080/api/payments/booking/${booking.id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

          const data = await response.json().catch(() => []);

          if (!response.ok) {
            throw new Error(
              `Unable to load payments for Booking #${booking.id}.`
            );
          }

          return (Array.isArray(data) ? data : []).map(payment => ({
            ...payment,
            bookingId: booking.id
          }));
        })
      );

      setMyPayments(paymentResults.flat());
      setShowPayments(true);
      scrollToSection(paymentsRef);

    } catch (error) {
      setError(error.message);
    } finally {
      setPaymentsLoading(false);
    }
  };
    // ADMIN: FETCH ALL PAYMENT RECORDS
  const fetchAdminPayments = async () => {
    setAdminPaymentsLoading(true);
    setError('');

    try {
      const response = await fetch(
        'http://localhost:8080/api/payments/all',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json().catch(() => []);

      if (!response.ok) {
        throw new Error(
          data?.message ||
          data?.error ||
          'Unable to load payment records.'
        );
      }

      setAdminPayments(Array.isArray(data) ? data : []);
      setShowAdminPayments(true);
      scrollToSection(paymentsRef);

    } catch (error) {
      setError(error.message);
    } finally {
      setAdminPaymentsLoading(false);
    }
  };

  // FETCH CUSTOMER REFUNDS
  const fetchMyRefunds = async () => {
    setRefundsLoading(true);
    setError('');

    try {
      const bookingsResponse = await fetch(
        'http://localhost:8080/api/bookings/my',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const bookingsData = await bookingsResponse.json().catch(() => []);

      if (!bookingsResponse.ok) {
        throw new Error(
          bookingsData?.message ||
          bookingsData?.error ||
          'Unable to load your bookings.'
        );
      }

      const bookings = Array.isArray(bookingsData) ? bookingsData : [];

      const refundResults = await Promise.all(
        bookings.map(async (booking) => {
          const response = await fetch(
            `http://localhost:8080/api/return-inspections/booking/${booking.id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

          const data = await response.json().catch(() => []);

          if (!response.ok) {
            throw new Error(
              `Unable to load refund details for Booking #${booking.id}.`
            );
          }

          return (Array.isArray(data) ? data : []).map(refund => ({
            ...refund,
            bookingId: booking.id
          }));
        })
      );

      setMyRefunds(refundResults.flat());
      setShowRefunds(true);
      scrollToSection(refundsRef);

    } catch (error) {
      setError(error.message);
    } finally {
      setRefundsLoading(false);
    }
  };

  const handleApproveBooking = async (bookingId) => {
    const confirmed = window.confirm(
      `Are you sure you want to approve Booking #${bookingId}?`
    );

    if (!confirmed) return;

    setApprovingId(bookingId);
    setError('');

    try {
      const response = await fetch(
        `http://localhost:8080/api/bookings/${bookingId}/approve`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || 'Booking approval failed.'
        );
      }

      alert(`Booking #${bookingId} approved successfully!`);
      await fetchPendingBookings();
    } catch (error) {
      alert(error.message);
    } finally {
      setApprovingId(null);
    }
  };

  const handleBookNow = (item) => {
    setSelectedEquipment(item);
    setStartDate('');
    setEndDate('');
    setQuantity(1);
  };

  const handleConfirmBooking = async () => {
    if (!startDate || !endDate) {
      alert('Please select start date and end date.');
      return;
    }

    if (endDate <= startDate) {
      alert('End date must be after start date.');
      return;
    }

    if (
      quantity < 1 ||
      quantity > selectedEquipment.availableQuantity
    ) {
      alert('Please select a valid quantity.');
      return;
    }

    if (!user.id) {
      alert('Customer information not found. Please login again.');
      return;
    }

    setBookingLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          customerId: user.id,
          equipmentId: selectedEquipment.id,
          quantity,
          startDate,
          endDate
        })
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
          data?.error ||
          'Booking could not be completed.'
        );
      }

      alert(`Booking successful! Booking ID: ${data.id}`);

      setSelectedEquipment(null);
      setStartDate('');
      setEndDate('');
      setQuantity(1);

      await fetchEquipment();
    } catch (error) {
      alert(error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('equiprentToken');
    localStorage.removeItem('equiprentUser');
    window.location.reload();
  };

  const categories = [
    'All',
    ...new Set(
      equipment
        .map(item => item.categoryName || item.category?.name)
        .filter(Boolean)
    )
  ];

  const filteredEquipment = equipment.filter(item => {
    const category = item.categoryName || item.category?.name || '';
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="dashboard-page">

      <nav className="dashboard-navbar">
        <h2>Equip<span>Rent.</span></h2>

        <div>
          <span style={{ marginRight: '18px', color: '#ff4545' }}>
            {role.replace('_', ' ')}
          </span>

          <button className="logout-button" onClick={handleLogout}>
  Logout
</button>
        </div>
      </nav>

      <div className="dashboard-content">

        <p className="dashboard-tagline">
          YOUR RENTAL. YOUR WAY.
        </p>

        <h1>
          Welcome, {user.name || user.fullName || 'Customer'}!
        </h1>

        {isAdmin && (
          <p className="dashboard-subtitle">
            Admin Dashboard – Manage bookings and equipment.
          </p>
        )}

        {isManager && (
          <p className="dashboard-subtitle">
            Rental Manager Dashboard – Review and approve bookings.
          </p>
        )}

        {isInventoryStaff && (
          <p className="dashboard-subtitle">
            Inventory Staff Dashboard – Manage equipment issues, returns and inspections.
          </p>
        )}

        {!isStaff && (
          <p className="dashboard-subtitle">
            Find the perfect equipment for your next big idea.
          </p>
        )}

        <div className="dashboard-cards">

          {isStaff ? (
            <>
              {(isAdmin || isManager) && (
                <div className="dashboard-card">
                  <span>📋</span>
                  <h3>Pending Bookings</h3>
                  <p>Review customer requests waiting for approval.</p>
                  <button onClick={fetchPendingBookings} disabled={pendingLoading}>
                    {pendingLoading ? 'Loading...' : 'View Pending Bookings →'}
                  </button>
                </div>
              )}
              {canHandleReturns && (
  <div className="dashboard-card">
    <span>📋</span>
    <h3>Approved Bookings</h3>
    <p>View customer bookings approved by Admin and issue equipment.</p>

    <button
      onClick={fetchApprovedBookings}
      disabled={approvedBookingsLoading}
    >
      {approvedBookingsLoading ? 'Loading...' : 'View Approved Bookings →'}
    </button>
  </div>
)}

              {canHandleReturns && (
                <div className="dashboard-card">
                  <span>↩️</span>
                  <h3>Equipment Returns</h3>
                  <p>Record returned equipment and complete its inspection.</p>
                  <button onClick={fetchIssuedEquipment} disabled={issuedLoading}>
                    {issuedLoading ? 'Loading...' : 'Manage Returns →'}
                  </button>
                </div>
              )}
              {isAdmin && (
  <div className="dashboard-card">
    <span>💳</span>
    <h3>Deposit & Payment Records</h3>
    <p>View customer deposits and all rental payment records.</p>
    <button
      onClick={fetchAdminPayments}
      disabled={adminPaymentsLoading}
    >
      {adminPaymentsLoading ? 'Loading Payments...' : 'View Payment Records →'}
    </button>
  </div>
)}

              <div className="dashboard-card">
                <span>📦</span>
                <h3>Equipment Catalogue</h3>
                <p>View available rental equipment.</p>

                <button onClick={fetchEquipment} disabled={loading}>
                  {loading ? 'Loading...' : 'View Equipment →'}
                </button>
                {isAdmin && (
  <button
    className="add-user-button"
    onClick={() => setShowAddEquipment(!showAddEquipment)}
  >
    {showAddEquipment ? 'Close Form' : '+ Add New Equipment'}
  </button>
)}
              </div>

              {isAdmin && (
                <div className="dashboard-card">
                  <span>👥</span>
                  <h3>User Management</h3>
                  <p>Admin access to the rental management system.</p>

                  <button
  onClick={fetchUsers}
  disabled={usersLoading}
>
  {usersLoading ? 'Loading Users...' : 'View Users →'}
</button>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="dashboard-card">
                <span>📦</span>
                <h3>Equipment Catalogue</h3>
                <p>Explore our collection of rental equipment.</p>

                <button onClick={fetchEquipment} disabled={loading}>
                  {loading ? 'Loading...' : 'Explore Equipment →'}
                </button>
              </div>

              <div className="dashboard-card">
                <span>📅</span>
                <h3>My Bookings</h3>
                <p>Keep track of your equipment bookings.</p>

                <button
                  onClick={fetchMyBookings}
                  disabled={myBookingsLoading}
                >
                  {myBookingsLoading ? 'Loading...' : 'View Bookings →'}
                </button>
              </div>

              <div className="dashboard-card">
                <span>💳</span>
                <h3>Payments</h3>
                <p>Manage your rental payments and deposits.</p>

                <button
                  onClick={fetchMyPayments}
                  disabled={paymentsLoading}
                >
                  {paymentsLoading ? 'Loading Payments...' : 'View Payments →'}
                </button>
              </div>

              <div className="dashboard-card">
                <span>💰</span>
                <h3>Refund Details</h3>
                <p>View your security deposit refunds and inspection charges.</p>

                <button
                  onClick={fetchMyRefunds}
                  disabled={refundsLoading}
                >
                  {refundsLoading ? 'Loading Refunds...' : 'View Refunds →'}
                </button>
              </div>
            </>
          )}

        </div>

        {error && (
          <p className="switch-text">{error}</p>
        )}
        {/* USER MANAGEMENT SECTION */}
{showUsers && isAdmin && (
  <section className="equipment-list" ref={usersRef}>
    <div className="catalogue-heading">
      <p className="dashboard-tagline">ADMINISTRATION</p>
      <h2>User Management</h2>
      <p>View all registered customers and staff members.</p>
      <input
  className="user-search-input"
  type="text"
  placeholder="🔍  Search users by name, email or role..."
  value={userSearch}
  onChange={(e) => setUserSearch(e.target.value)}
/>
    </div>
    <select
  className="user-role-select"
  value={userRoleFilter}
  onChange={(e) => setUserRoleFilter(e.target.value)}
>
  <option value="ALL">All Roles</option>
  <option value="ADMIN">Admin</option>
  <option value="CUSTOMER">Customer</option>
  <option value="RENTAL_MANAGER">Rental Manager</option>
  <option value="INVENTORY_STAFF">Inventory Staff</option>
</select>

{/* ADD NEW USER BUTTON */}
<button
  className="add-user-button"
  onClick={() => setShowAddUser(!showAddUser)}
>
  {showAddUser ? 'Cancel Add User' : '+ Add New User'}
</button>

{/* ADD NEW USER FORM */}
{showAddUser && (
  <div className="booking-form">
    <h2>Add New User</h2>
    <p>Create a new customer or staff account.</p>

    <form onSubmit={handleCreateUser}>

      <label>Full Name *</label>
      <input
        type="text"
        placeholder="Enter full name"
        value={newUserName}
        onChange={e => setNewUserName(e.target.value)}
        required
      />

      <label>Email Address *</label>
      <input
        type="email"
        placeholder="Enter email address"
        value={newUserEmail}
        onChange={e => setNewUserEmail(e.target.value)}
        required
      />

      <label>Password *</label>
      <input
        type="password"
        placeholder="Enter password"
        value={newUserPassword}
        onChange={e => setNewUserPassword(e.target.value)}
        minLength="6"
        required
      />

      <label>Phone Number</label>
      <input
        type="tel"
        placeholder="Enter phone number"
        value={newUserPhone}
        onChange={e => setNewUserPhone(e.target.value)}
      />

      <label>Select User Role *</label>
      <select
        value={newUserRole}
        onChange={e => setNewUserRole(e.target.value)}
        required
      >
        <option value="CUSTOMER">Customer</option>
        <option value="RENTAL_MANAGER">Rental Manager</option>
        <option value="INVENTORY_STAFF">Inventory Staff</option>
        <option value="ADMIN">Admin</option>
      </select>

      <button
        type="submit"
        className="confirm-booking-button"
        disabled={creatingUser}
      >
        {creatingUser ? 'Creating User...' : 'Create User'}
      </button>

    </form>
  </div>
)}
    <button
  className="refresh-users-button"
  onClick={fetchUsers}
  disabled={usersLoading}
>
  {usersLoading ? 'Refreshing...' : '↻ Refresh Users'}
</button>

    {filteredUsers.length === 0 ? (
      <p className="empty-catalogue">
        No matching users found.
      </p>
    ) : (
      <div className="equipment-grid">
        {filteredUsers.map(user => (
          <div className="equipment-product-card" key={user.id}>
            <div className="equipment-product-info">
              <h3>{user.name}</h3>
              <p>User ID: {user.id}</p>
              <p>Email: {user.email}</p>
              <p>Role: {user.role}</p>
              <p>Phone: {user.phone || 'Not provided'}</p>
              <p>Registered: {user.createdAt || 'Not available'}</p>
              {user.email !== localStorage.getItem('equiprentUserEmail') && (
  <button
    onClick={() => handleDeleteUser(user.id, user.name)}
    className="delete-user-button"
  >
    Delete User
  </button>
)}
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
)}

{showApprovedBookings && canHandleReturns && (
  <section className="equipment-list">
    <div className="catalogue-heading">
      <p className="dashboard-tagline">INVENTORY MANAGEMENT</p>
      <h2>Approved Bookings</h2>
      <p>Select an approved customer booking and issue the equipment.</p>
    </div>

    <button
      onClick={fetchApprovedBookings}
      disabled={approvedBookingsLoading}
    >
      {approvedBookingsLoading ? 'Refreshing...' : 'Refresh Approved Bookings'}
    </button>

    {approvedBookings.length === 0 ? (
      <p className="empty-catalogue">
        No approved bookings are currently available.
      </p>
    ) : (
      <div className="equipment-grid">
        {approvedBookings.map(booking => (
          <div className="equipment-product-card" key={booking.id}>
            <div className="equipment-product-info">
              <h3>Booking #{booking.id}</h3>
              <p>Customer ID: {booking.customerId}</p>
              <p>Start Date: {booking.startDate}</p>
              <p>End Date: {booking.endDate}</p>
              <p>Status: {booking.status}</p>

              {booking.equipmentItems?.map(item => {
                const conditionKey = `${booking.id}-${item.equipmentId}`;

                return (
                  <div key={conditionKey}>
                    <hr />
                    <h4>{item.equipmentName}</h4>
                    <p>Equipment ID: {item.equipmentId}</p>
                    <p>Quantity: {item.quantity}</p>

                    <label>Condition Before Issue</label>
                    <textarea
                      rows="3"
                      placeholder="Example: Good condition"
                      value={issueConditions[conditionKey] || ''}
                      onChange={e =>
                        setIssueConditions(prev => ({
                          ...prev,
                          [conditionKey]: e.target.value
                        }))
                      }
                    />

                    <button
                      onClick={() => handleIssueEquipment(booking, item)}
                      disabled={issuingBookingId === booking.id}
                    >
                      {issuingBookingId === booking.id
                        ? 'Issuing...'
                        : 'Issue Equipment →'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
)}


        {showIssuedEquipment && canHandleReturns && (
          
          <section className="equipment-list" ref={issuedRef}>
            <div className="catalogue-heading">
              <p className="dashboard-tagline">INVENTORY MANAGEMENT</p>
              <h2>Issued Equipment</h2>
              <p>Record equipment returns and then complete the inspection.</p>
            </div>

            <button onClick={fetchIssuedEquipment} disabled={issuedLoading}>
              {issuedLoading ? 'Refreshing...' : 'Refresh Issued Equipment'}
            </button>

            {issuedEquipment.length === 0 ? (
              <p className="empty-catalogue">No equipment is currently marked as issued.</p>
            ) : (
              <div className="equipment-grid">
                {issuedEquipment.map(issue => (
                  <div className="equipment-product-card" key={issue.id}>
                    <div className="equipment-product-info">
                      <h3>Issue #{issue.id}</h3>
                      <p>Booking ID: #{issue.bookingId}</p>
                      <p>Equipment ID: {issue.equipmentId}</p>
                      <p>Quantity: {issue.quantity}</p>
                      <p>Issued Condition: {issue.conditionAtIssue || 'N/A'}</p>
                      <p>Status: {issue.status || 'ISSUED'}</p>

                      <label>Condition at Return</label>
                      <textarea
                        rows="3"
                        placeholder="Example: Good condition / minor scratches"
                        value={returnConditions[issue.id] || ''}
                        onChange={e => setReturnConditions(prev => ({ ...prev, [issue.id]: e.target.value }))}
                      />

                      <label>Damage Charges (₹)</label>
                      <input
                        type="number" min="0" step="0.01"
                        value={returnDamageCharges[issue.id] ?? '0'}
                        onChange={e => setReturnDamageCharges(prev => ({ ...prev, [issue.id]: e.target.value }))}
                      />

                      <button
                        className="book-button"
                        onClick={() => handleMarkReturned(issue)}
                        disabled={returningIssueId === issue.id}
                      >
                        {returningIssueId === issue.id ? 'Saving Return...' : 'Mark as Returned'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {canHandleReturns && returnedIssues.length > 0 && (
          <section className="equipment-list">
            <div className="catalogue-heading">
              <p className="dashboard-tagline">RETURN INSPECTION</p>
              <h2>Returned Equipment</h2>
              <p>Complete the inspection to calculate the customer's final refund.</p>
            </div>

            <div className="equipment-grid">
              {returnedIssues.map(item => (
                <div className="equipment-product-card" key={item.id}>
                  <div className="equipment-product-info">
                    <h3>Booking #{item.bookingId}</h3>
                    <p>Issue ID: {item.id}</p>
                    <p>Equipment ID: {item.equipmentId}</p>
                    <p>Return Condition: {item.conditionAtReturn}</p>
                    <p>Return Damage Charges: ₹{item.damageCharges}</p>
                    {completedInspectionIds.includes(item.id) ? (
                      <p><strong>Inspection Completed</strong></p>
                    ) : (
                      <button className="book-button" onClick={() => {
                        setSelectedReturnedIssue(item);
                        setInspectionNotes(item.conditionAtReturn || '');
                        setInspectionDamage(String(item.damageCharges || 0));
                        setInspectionMissing('0');
                      }}>Complete Inspection</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {canHandleReturns && selectedReturnedIssue && (
          <section className="equipment-list">
            <div className="catalogue-heading">
              <p className="dashboard-tagline">FINAL INSPECTION</p>
              <h2>Inspect Booking #{selectedReturnedIssue.bookingId}</h2>
              <p>Enter inspection notes and charges. The backend calculates the final refund from the successful security deposit.</p>
            </div>

            <div className="booking-form">
              <label>Condition Notes</label>
              <textarea rows="4" value={inspectionNotes} onChange={e => setInspectionNotes(e.target.value)} placeholder="Describe the returned equipment condition" />

              <label>Damage Charge (₹)</label>
              <input type="number" min="0" step="0.01" value={inspectionDamage} onChange={e => setInspectionDamage(e.target.value)} />

              <label>Missing Item Charge (₹)</label>
              <input type="number" min="0" step="0.01" value={inspectionMissing} onChange={e => setInspectionMissing(e.target.value)} />

              <p><strong>Total Inspection Charges: ₹{(Math.max(0, Number(inspectionDamage) || 0) + Math.max(0, Number(inspectionMissing) || 0)).toFixed(2)}</strong></p>
              <p>Final refund will be calculated by the backend using the deposit payment record.</p>

              <button className="confirm-booking-button" onClick={handleCompleteInspection} disabled={inspectionLoading}>
                {inspectionLoading ? 'Saving Inspection...' : 'Complete Inspection & Calculate Refund'}
              </button>
              <button onClick={() => setSelectedReturnedIssue(null)} disabled={inspectionLoading}>Cancel</button>
            </div>
          </section>
        )}

        {showPending && isStaff && (
          <section className="equipment-list" ref={pendingRef}>

            <div className="catalogue-heading">
              <p className="dashboard-tagline">
                BOOKING MANAGEMENT
              </p>

              <h2>Pending Bookings</h2>
              <p>Review customer bookings and approve requests.</p>
            </div>

            <button onClick={fetchPendingBookings} disabled={pendingLoading}>
              {pendingLoading ? 'Refreshing...' : 'Refresh Bookings'}
            </button>

            {pendingBookings.length === 0 ? (
              <p className="empty-catalogue">
                No pending bookings found.
              </p>
            ) : (
              <div className="equipment-grid">

                {pendingBookings.map((booking) => {
  return (
    <div className="pending-booking-card" key={booking.id}>

      <div className="pending-booking-info">

        <div className="booking-card-header">
          <h3>Booking #{booking.id}</h3>
          <span className="booking-status-pending">
            {booking.status || 'PENDING'}
          </span>
        </div>

        <div className="booking-card-details">
          <p>Customer ID: <strong>{booking.customerId ?? 'N/A'}</strong></p>
          <p>Start Date: <strong>{booking.startDate || 'N/A'}</strong></p>
          <p>End Date: <strong>{booking.endDate || 'N/A'}</strong></p>
        </div>

        <div className="booking-card-amount">
          <div>
            <span>Total Amount</span>
            <strong>₹{booking.totalAmount ?? 'N/A'}</strong>
          </div>

          <div>
            <span>Deposit</span>
            <strong>₹{booking.depositAmount ?? 'N/A'}</strong>
          </div>
        </div>
        

        <button
          className="book-button"
          onClick={() => handleApproveBooking(booking.id)}
          disabled={approvingId === booking.id}
        >
          {approvingId === booking.id
            ? 'Approving...'
            : 'Approve Booking'}
        </button>

      </div>
    </div>
  );
})}
              </div>
            )}

          </section>
        )}

        {showMyBookings && !isStaff && (
          <section className="equipment-list" ref={bookingsRef}>

            <div className="catalogue-heading">
              <p className="dashboard-tagline">BOOKING HISTORY</p>
              <h2>My Bookings</h2>
              <p>Track your equipment rental requests and approval status.</p>
            </div>

            <button onClick={fetchMyBookings} disabled={myBookingsLoading}>
              {myBookingsLoading ? 'Refreshing...' : 'Refresh Bookings'}
            </button>

            {myBookings.length === 0 ? (
              <p className="empty-catalogue">
                You have no bookings yet.
              </p>
            ) : (
              <div className="equipment-grid">

                {myBookings.map((booking) => {
                  return (
                    <div className="equipment-product-card" key={booking.id}>
                      <div className="equipment-product-info">

                        <h3>Booking #{booking.id}</h3>
                        <h4>Equipment Details</h4>

                        {booking.equipmentItems &&
                        booking.equipmentItems.length > 0 ? (
                          booking.equipmentItems.map((item, index) => {
                            return (
                              <div key={index}>
                                <p>Equipment: {item.equipmentName}</p>
                                <p>Quantity: {item.quantity}</p>
                                <p>Daily Rate: ₹{item.dailyRate}</p>
                              </div>
                            );
                          })
                        ) : (
                          <p>Equipment details unavailable.</p>
                        )}

                        <p>Start Date: {booking.startDate || 'N/A'}</p>
                        <p>End Date: {booking.endDate || 'N/A'}</p>
                        <p>Total Amount: ₹{booking.totalAmount ?? 'N/A'}</p>
                        <p>Security Deposit: ₹{booking.depositAmount ?? 'N/A'}</p>
                        <p>Status: {booking.status || 'PENDING'}</p>

                      </div>
                    </div>
                  );
                })}

              </div>
            )}

          </section>
        )}

        {showPayments && !isStaff && (
          <section className="equipment-list" ref={paymentsRef}>

            <div className="catalogue-heading">
              <p className="dashboard-tagline">PAYMENT HISTORY</p>
              <h2>My Payments</h2>
              <p>View your rental payments and security deposits.</p>
            </div>

            <button
              onClick={fetchMyPayments}
              disabled={paymentsLoading}
            >
              {paymentsLoading ? 'Refreshing...' : 'Refresh Payments'}
            </button>

            {myPayments.length === 0 ? (
              <p className="empty-catalogue">
                No payment records found.
              </p>
            ) : (
              <div className="equipment-grid">

                {myPayments.map((payment) => (
                  <div className="equipment-product-card" key={payment.id}>
                    <div className="equipment-product-info">

                      <h3>Payment #{payment.id}</h3>
                      <h4>Payment Details</h4>

                      <p>Booking ID: #{payment.bookingId}</p>
                      <p>Amount: ₹{payment.amount ?? '0.00'}</p>
                      <p>Payment Type: {payment.paymentType || 'N/A'}</p>
                      <p>Payment Status: {payment.paymentStatus || 'N/A'}</p>

                      <p>
                        Payment Date: {payment.paymentDate
                          ? new Date(payment.paymentDate).toLocaleString()
                          : 'N/A'}
                      </p>

                    </div>
                  </div>
                ))}

              </div>
            )}

          </section>
        )}
        {/* ADMIN: ALL PAYMENT RECORDS */}
{showAdminPayments && isAdmin && (
  <section className="equipment-list" ref={paymentsRef}>

    <div className="catalogue-heading">
      <p className="dashboard-tagline">ADMIN FINANCIAL OVERVIEW</p>
      <h2>Deposit & Payment Records</h2>
      <p>View all customer deposits and rental payment transactions.</p>
    </div>

    <button
      onClick={fetchAdminPayments}
      disabled={adminPaymentsLoading}
    >
      {adminPaymentsLoading ? 'Refreshing...' : 'Refresh Payment Records'}
    </button>

    {adminPayments.length === 0 ? (
      <p className="empty-catalogue">
        No payment records found.
      </p>
    ) : (
      <div className="equipment-grid">
        {adminPayments.map((payment) => (
          <div className="equipment-product-card" key={payment.id}>
            <div className="equipment-product-info">

              <h3>Payment #{payment.id}</h3>
              <h4>Transaction Details</h4>

              <p>Booking ID: #{payment.bookingId}</p>
              <p>Amount: ₹{payment.amount ?? '0.00'}</p>
              <p>Payment Type: {payment.paymentType || 'N/A'}</p>
              <p>Payment Status: {payment.paymentStatus || 'N/A'}</p>

              <p>
                Payment Date: {payment.paymentDate
                  ? new Date(payment.paymentDate).toLocaleString()
                  : 'N/A'}
              </p>

            </div>
          </div>
        ))}
      </div>
    )}

  </section>
)}

        {showRefunds && !isStaff && (
          <section className="equipment-list" ref={refundsRef}>

            <div className="catalogue-heading">
              <p className="dashboard-tagline">REFUND HISTORY</p>
              <h2>My Refunds</h2>
              <p>View your security deposit refunds and inspection details.</p>
            </div>

            <button
              onClick={fetchMyRefunds}
              disabled={refundsLoading}
            >
              {refundsLoading ? 'Refreshing...' : 'Refresh Refunds'}
            </button>

            {myRefunds.length === 0 ? (
              <p className="empty-catalogue">
                No refund records found. Refund details will appear after equipment return and inspection.
              </p>
            ) : (
              <div className="equipment-grid">

                {myRefunds.map((refund) => (
                  <div className="equipment-product-card" key={refund.id}>
                    <div className="equipment-product-info">

                      <h3>Refund #{refund.id}</h3>
                      <h4>Refund Details</h4>

                      <p>Booking ID: #{refund.bookingId}</p>
                      <p>Condition Notes: {refund.conditionNotes || 'N/A'}</p>
                      <p>Damage Charge: ₹{refund.damageCharge ?? '0.00'}</p>
                      <p>Missing Item Charge: ₹{refund.missingItemCharge ?? '0.00'}</p>

                      <p>
                        <strong>
                          Final Refund: ₹{refund.finalRefund ?? '0.00'}
                        </strong>
                      </p>

                      <p>
                        Inspection Date: {refund.inspectedAt
                          ? new Date(refund.inspectedAt).toLocaleString()
                          : 'N/A'}
                      </p>

                    </div>
                  </div>
                ))}

              </div>
            )}

          </section>
        )}

        {showEquipment && (
          <section className="equipment-list" ref={equipmentRef}>

            <div className="catalogue-heading">
              <p className="dashboard-tagline">
                EXPLORE OUR COLLECTION
              </p>

              <h2>Find Your Perfect Equipment</h2>

              <p>
                Quality equipment. Flexible rentals. Great experiences.
              </p>
            </div>

            <input
              className="catalogue-search"
              type="text"
              placeholder="Search cameras, laptops, speakers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {/* ADMIN: ADD EQUIPMENT FORM */}
{isAdmin && showAddEquipment && (
  <div className="equipment-product-card" ref={addEquipmentFormRef}>
    <div className="equipment-product-info">

      <h2>Add New Equipment</h2>

      <input
        type="text"
        placeholder="Equipment Name"
        value={newEquipmentName}
        onChange={e => setNewEquipmentName(e.target.value)}
      />

      <textarea
        placeholder="Equipment Description"
        value={newEquipmentDescription}
        onChange={e => setNewEquipmentDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Category ID (optional)"
        value={newEquipmentCategoryId}
        onChange={e => setNewEquipmentCategoryId(e.target.value)}
      />

      <input
        type="number"
        placeholder="Daily Rental Rate (₹)"
        value={newEquipmentDailyRate}
        onChange={e => setNewEquipmentDailyRate(e.target.value)}
      />

      <input
        type="number"
        placeholder="Security Deposit (₹)"
        value={newEquipmentDeposit}
        onChange={e => setNewEquipmentDeposit(e.target.value)}
      />

      <input
        type="number"
        placeholder="Total Quantity"
        value={newEquipmentQuantity}
        onChange={e => setNewEquipmentQuantity(e.target.value)}
      />

      <button
        className="add-user-button"
        disabled={addingEquipment}
        onClick={addEquipment}
      >
        {addingEquipment ? 'Adding Equipment...' : 'Save Equipment'}
      </button>

    </div>
  </div>
)}

            <div className="category-filters">
              {categories.map((category) => {
                return (
                  <button
                    key={category}
                    className={
                      selectedCategory === category ? 'active-filter' : ''
                    }
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="equipment-grid">

              {filteredEquipment.map((item) => {
                return (
                  <div className="equipment-product-card" key={item.id}>

                    <div className="equipment-image">
                      <img
                        src={
                          equipmentImages[item.name] ||
                          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700'
                        }
                        alt={item.name}
                      />

                      <span className="stock-label">
                        {item.availableQuantity > 0
                          ? 'Available'
                          : 'Out of Stock'}
                      </span>
                    </div>

                    <div className="equipment-product-info">

                      <h3>{item.name}</h3>
                      <p>{item.description}</p>

                      <div className="equipment-price">
                        <strong>
                          ₹{item.dailyRate} <small>/ day</small>
                        </strong>
                      </div>

                      <p className="deposit-info">
                        Security Deposit: ₹{item.depositAmount}
                      </p>

                      <p className="quantity-info">
                        Available: {item.availableQuantity}
                      </p>
                      {/* ADMIN: EDIT EQUIPMENT FORM */}
{isAdmin && editingEquipmentId === item.id && (
  <div className="equipment-product-info">
    <h3>Edit Equipment</h3>

    <input
      type="text"
      placeholder="Equipment Name"
      value={editEquipmentName}
      onChange={e => setEditEquipmentName(e.target.value)}
    />

    <textarea
      placeholder="Equipment Description"
      value={editEquipmentDescription}
      onChange={e => setEditEquipmentDescription(e.target.value)}
    />

    <input
      type="number"
      placeholder="Category ID"
      value={editEquipmentCategoryId}
      onChange={e => setEditEquipmentCategoryId(e.target.value)}
    />

    <input
      type="number"
      placeholder="Daily Rental Rate"
      value={editEquipmentDailyRate}
      onChange={e => setEditEquipmentDailyRate(e.target.value)}
    />

    <input
      type="number"
      placeholder="Security Deposit"
      value={editEquipmentDeposit}
      onChange={e => setEditEquipmentDeposit(e.target.value)}
    />

    <input
      type="number"
      placeholder="Total Quantity"
      value={editEquipmentQuantity}
      onChange={e => setEditEquipmentQuantity(e.target.value)}
    />

    <button
      className="add-user-button"
      onClick={saveEquipmentChanges}
      disabled={updatingEquipment}
    >
      {updatingEquipment ? 'Saving...' : 'Save Changes'}
    </button>

    <button
      className="book-button"
      onClick={() => setEditingEquipmentId(null)}
      disabled={updatingEquipment}
    >
      Cancel
    </button>
  </div>
)}

                      {/* ADMIN: EDIT EQUIPMENT BUTTON */}
{isAdmin && (
  <button
    className="add-user-button"
    onClick={() => updateEquipment(item)}
  >
    Edit Equipment ✏️
  </button>
)}
<div style={{ marginTop: '18px', marginBottom: '18px' }}>
  {isAdmin && (
    <button
      className="add-user-button"
      onClick={() => deleteEquipment(item.id)}
    >
      Delete Equipment 🗑️
    </button>
  )}
</div>

{/* CUSTOMER: BOOK EQUIPMENT BUTTON */}
{!isStaff && (
  <button
    className="book-button"
    disabled={item.availableQuantity <= 0}
    onClick={() => handleBookNow(item)}
  >
    {item.availableQuantity > 0
      ? 'Book Now →'
      : 'Unavailable'}
  </button>
)}

                    </div>
                  </div>
                );
              })}

            </div>

            {filteredEquipment.length === 0 && (
              <p className="empty-catalogue">
                No matching equipment found.
              </p>
            )}

          </section>
        )}

      </div>

      {!isStaff && selectedEquipment && (
        <div
          className="booking-modal-overlay"
          onClick={() => !bookingLoading && setSelectedEquipment(null)}
        >

          <div
            className="booking-form"
            onClick={e => e.stopPropagation()}
          >

            <button
              className="booking-close"
              onClick={() => setSelectedEquipment(null)}
              disabled={bookingLoading}
            >
              ×
            </button>

            <p className="booking-tagline">
              EQUIPMENT RENTAL
            </p>

            <h2>Complete Your Booking</h2>

            <p className="booking-description">
              Reserve your equipment in a few simple steps.
            </p>

            <div className="booking-equipment">
              <h3>{selectedEquipment.name}</h3>
              <p>Daily Rent: ₹{selectedEquipment.dailyRate}</p>
              <p>Security Deposit: ₹{selectedEquipment.depositAmount}</p>
              <p>Available Quantity: {selectedEquipment.availableQuantity}</p>
            </div>

            <div className="booking-fields">

              <div>
                <label>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  min={today}
                  onChange={e => {
                    setStartDate(e.target.value);
                    setEndDate('');
                  }}
                />
              </div>

              <div>
                <label>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate || today}
                  onChange={e => setEndDate(e.target.value)}
                />
              </div>

              <div>
                <label>Quantity</label>
                <input
                  type="number"
                  min="1"
                  max={selectedEquipment.availableQuantity}
                  value={quantity}
                  onChange={e => {
                    const value = Number(e.target.value);

                    if (
                      value >= 1 &&
                      value <= selectedEquipment.availableQuantity
                    ) {
                      setQuantity(value);
                    }
                  }}
                />
              </div>

            </div>

            <button
              className="confirm-booking-button"
              onClick={handleConfirmBooking}
              disabled={bookingLoading}
            >
              {bookingLoading ? 'Processing Booking...' : 'Confirm Booking'}
            </button>

            <p className="booking-note">
              Your booking will be submitted for approval.
            </p>

          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;
