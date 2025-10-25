import { useCallback, useState } from "react";
import { 
  getMembers, 
  getMember, 
  createMember, 
  updateMember, 
  deleteMember, 
  getMemberFilterOptions 
} from "../infrastructure/member-api";
import toast from "react-hot-toast";

export const useMembers = () => {
  const [loading, setLoading] = useState(false);
  const [members, setMembers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [filterOptions, setFilterOptions] = useState(null);

  const fetchMembers = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      const response = await getMembers(params);
      
      if (response && response.data) {
        setMembers(response.data);
        setPagination(response.pagination);
      } else {
        // Fallback for development when API is not available
        setMembers([]);
        setPagination(null);
      }
      
      return response;
    } catch (error) {
      console.error('Error fetching members:', error);
      // Don't show toast in development to avoid spam
      if (process.env.NODE_ENV === 'production') {
        toast.error('Failed to fetch members');
      }
      // Set empty state for development
      setMembers([]);
      setPagination(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchMember = useCallback(async (id) => {
    try {
      setLoading(true);
      const response = await getMember(id);
      return response?.data || null;
    } catch (error) {
      console.error('Error fetching member:', error);
      if (process.env.NODE_ENV === 'production') {
        toast.error('Failed to fetch member details');
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const addMember = useCallback(async (memberData) => {
    try {
      setLoading(true);
      const response = await createMember(memberData);
      
      toast.success('Member created successfully!');
      return response.data;
    } catch (error) {
      console.error('Error creating member:', error);
      toast.error('Failed to create member');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const editMember = useCallback(async (id, memberData) => {
    try {
      setLoading(true);
      const response = await updateMember(id, memberData);
      
      toast.success('Member updated successfully!');
      return response.data;
    } catch (error) {
      console.error('Error updating member:', error);
      toast.error('Failed to update member');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const removeMember = useCallback(async (id) => {
    try {
      setLoading(true);
      await deleteMember(id);
      
      // Remove from local state
      setMembers(prev => prev.filter(member => member.id !== id));
      
      toast.success('Member deleted successfully!');
    } catch (error) {
      console.error('Error deleting member:', error);
      toast.error('Failed to delete member');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchFilterOptions = useCallback(async () => {
    try {
      const response = await getMemberFilterOptions();
      const data = response?.data || {
        career_disciplines: ['student', 'professional', 'nysc', 'entrepreneur'],
        marital_statuses: ['single', 'married', 'divorced', 'widowed'],
        ministries: [],
        extensions: [],
        countries: [],
        states: [],
      };
      setFilterOptions(data);
      return data;
    } catch (error) {
      console.error('Error fetching filter options:', error);
      // Provide fallback data for development
      const fallbackData = {
        career_disciplines: ['student', 'professional', 'nysc', 'entrepreneur'],
        marital_statuses: ['single', 'married', 'divorced', 'widowed'],
        ministries: [],
        extensions: [],
        countries: [],
        states: [],
      };
      setFilterOptions(fallbackData);
      if (process.env.NODE_ENV === 'production') {
        toast.error('Failed to fetch filter options');
      }
      return fallbackData;
    }
  }, []);

  return {
    loading,
    members,
    pagination,
    filterOptions,
    fetchMembers,
    fetchMember,
    addMember,
    editMember,
    removeMember,
    fetchFilterOptions,
  };
};
