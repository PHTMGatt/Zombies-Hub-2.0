import React from 'react';
import StaffPage from '../components/StaffPage';
import LightningSwitchBoard from '../components/LightningSwitchBoard';
import originsStaffPages from '../data/originsStaffPages';

export default function LightningStaff() {
  return <StaffPage staff={originsStaffPages.lightning} tools={<LightningSwitchBoard id="switches" />} />;
}
