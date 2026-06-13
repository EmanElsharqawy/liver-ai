import Dropdown from '../ui/Dropdown';

const PatientInfoForm = ({ firstName, lastName, gender, age, onChange }) => {
  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ];
  const inputClassName = 'bg-deep-navy/50 border border-white/10 rounded-xl px-4 py-3 text-white';
  const handleFieldChange = (field) => (e) => onChange(field, e.target.value);

  return (
    <div className="bg-white/[0.03] rounded-2xl border border-white/10 p-4 sm:p-6 mb-8">
      <h4 className="text-lg font-bold text-accent-teal mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined">person</span> Patient Data
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={handleFieldChange('firstName')}
          className={inputClassName}
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={handleFieldChange('lastName')}
          className={inputClassName}
        />
        <Dropdown
          options={genderOptions}
          value={gender}
          onChange={(val) => onChange('gender', val)}
          placeholder="Gender"
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={handleFieldChange('age')}
          className={inputClassName}
        />
      </div>
    </div>
  );
};

export default PatientInfoForm;