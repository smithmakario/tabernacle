import React from "react";
import MemberForm from "../MemberForm";

const Personal = ({ memberId, onSuccess, onCancel }) => {
  return <MemberForm memberId={memberId} onSuccess={onSuccess} onCancel={onCancel} />;
};

export default Personal;
