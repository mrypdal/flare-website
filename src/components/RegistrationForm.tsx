import { useState, useEffect } from 'react';

const API_URL = 'https://flare-scorer.onrender.com/api/registration';

interface Props {
  onClose?: () => void;
}

export default function RegistrationForm({ onClose }: Props) {
  const todayStr = new Date().toISOString().slice(0, 10);

  const [titleChoice, setTitleChoice] = useState<string>('Dr.');
  const [titleOther, setTitleOther] = useState<string>('');
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');

  const [streetAddress, setStreetAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [country, setCountry] = useState<string>('');

  const [affiliation, setAffiliation] = useState<string>('');

  const [extraNights, setExtraNights] = useState<'No' | 'Yes'>('No');
  const [extraCheckin, setExtraCheckin] = useState<string>('');
  const [extraCheckout, setExtraCheckout] = useState<string>('');

  const [dietaryHas, setDietaryHas] = useState<'No' | 'Yes'>('No');
  const [dietaryDetails, setDietaryDetails] = useState<string>('');

  const [declarationAccepted, setDeclarationAccepted] = useState<boolean>(false);
  const [declarationName, setDeclarationName] = useState<string>('');
  const [declarationDate, setDeclarationDate] = useState<string>(todayStr);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [wasUpdated, setWasUpdated] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Wake up Render backend immediately on mount
  useEffect(() => {
    fetch(API_URL, { method: 'GET' }).catch(() => {});
  }, []);

  const finalTitle = titleChoice === 'Other' ? titleOther.trim() : titleChoice;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      setError('Please fill in First Name, Last Name, and Email Address.');
      return;
    }
    if (!phone.trim() || !streetAddress.trim() || !city.trim() || !country.trim() || !affiliation.trim()) {
      setError('Please complete Phone Number, Home Address, and Affiliation.');
      return;
    }
    if (extraNights === 'Yes' && (!extraCheckin.trim() || !extraCheckout.trim())) {
      setError('Please specify the additional check-in and check-out dates (or select No).');
      return;
    }
    if (dietaryHas === 'Yes' && !dietaryDetails.trim()) {
      setError('Please specify your dietary restrictions (or select No).');
      return;
    }
    if (!declarationAccepted || !declarationName.trim()) {
      setError('Please check the declaration box and enter your full name as signature.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: finalTitle,
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          street_address: streetAddress.trim(),
          city: city.trim(),
          country: country.trim(),
          affiliation: affiliation.trim(),
          extra_nights: extraNights,
          extra_checkin: extraCheckin.trim(),
          extra_checkout: extraCheckout.trim(),
          dietary_has: dietaryHas,
          dietary_details: dietaryDetails.trim(),
          declaration_accepted: declarationAccepted,
          declaration_name: declarationName.trim(),
          declaration_date: declarationDate.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setWasUpdated(Boolean(data.updated));
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setError(data.error || 'Could not save registration. Please try again.');
      }
    } catch {
      setError('Network error while connecting to server. Please click Submit again in a few seconds.');
    }
    setSubmitting(false);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '10px',
    border: '1.5px solid #cbd5e1',
    fontSize: '0.96rem',
    backgroundColor: '#fff',
    color: '#0f172a',
    boxSizing: 'border-box',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontWeight: 600,
    fontSize: '0.92rem',
    color: '#0f172a',
    marginBottom: '6px',
  };

  const cardSectionStyle: React.CSSProperties = {
    padding: '22px',
    borderRadius: '14px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    marginBottom: '22px',
  };

  return (
    <section className="section" style={{ paddingTop: '110px', paddingBottom: '60px' }}>
      <div className="container" style={{ maxWidth: '860px' }}>
        <div
          className="glass"
          style={{
            padding: '36px 32px',
            borderRadius: '20px',
            backgroundColor: 'rgba(255,255,255,0.97)',
            boxShadow: '0 10px 30px rgba(15, 23, 42, 0.08)',
            border: '1px solid rgba(2, 132, 199, 0.2)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
            <div>
              <span
                style={{
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(2, 132, 199, 0.12)',
                  color: '#0284c7',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '10px',
                }}
              >
                Oslo, Norway • 14–15 April 2027
              </span>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0f172a', margin: '0 0 6px 0' }}>
                Defining Flare in Non-Systemic JIA Consensus Meeting in Oslo
              </h2>
              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0284c7', marginBottom: '8px' }}>
                Participant Registration Form
              </div>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#fff',
                  color: '#475569',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                }}
              >
                Back to Main Website
              </button>
            )}
          </div>

          <p style={{ color: '#334155', lineHeight: 1.6, marginTop: '6px', marginBottom: '14px' }}>
            Thank you for registering for the consensus meeting in Oslo. Please complete the form below with the requested information.
          </p>

          <div
            style={{
              padding: '12px 16px',
              borderRadius: '10px',
              backgroundColor: 'rgba(2, 132, 199, 0.08)',
              border: '1px solid rgba(2, 132, 199, 0.25)',
              color: '#0c4a6e',
              fontSize: '0.9rem',
              marginBottom: '24px',
              lineHeight: 1.5,
            }}
          >
            <strong>Need to update your details later?</strong> If anything changes after you register (such as hotel dates, dietary needs, or contact details), simply submit this form again using the same email address — your registration will be updated automatically.
          </div>

          {submitted ? (
            <div
              style={{
                padding: '28px',
                borderRadius: '16px',
                backgroundColor: 'rgba(22, 163, 74, 0.08)',
                border: '1.5px solid rgba(22, 163, 74, 0.35)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2.2rem', marginBottom: '8px' }}>✅</div>
              <h3 style={{ fontSize: '1.35rem', color: '#15803d', margin: '0 0 8px 0' }}>
                {wasUpdated
                  ? `Thank you, ${finalTitle ? finalTitle + ' ' : ''}${firstName} ${lastName}! Your registration has been updated.`
                  : `Thank you, ${finalTitle ? finalTitle + ' ' : ''}${firstName} ${lastName}! Your registration is confirmed.`}
              </h3>
              <p style={{ color: '#334155', margin: '0 0 18px 0', fontSize: '0.95rem' }}>
                We look forward to welcoming you to Oslo on 13–15 April 2027. If you ever need to change any details later, you can edit below or re-open this link and submit a new form at any time.
              </p>

              <div
                style={{
                  textAlign: 'left',
                  background: '#fff',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  marginBottom: '20px',
                  fontSize: '0.9rem',
                  color: '#0f172a',
                  lineHeight: 1.6,
                }}
              >
                <div><strong>Name:</strong> {finalTitle ? `${finalTitle} ` : ''}{firstName} {lastName}</div>
                <div><strong>Email & Phone:</strong> {email} | {phone}</div>
                <div><strong>Home Address:</strong> {streetAddress}, {city}, {country}</div>
                <div><strong>Affiliation:</strong> {affiliation}</div>
                <div>
                  <strong>Additional Hotel Nights:</strong>{' '}
                  {extraNights === 'Yes' ? `Yes (${extraCheckin} to ${extraCheckout})` : 'No (Standard 13–15 April 2027)'}
                </div>
                <div>
                  <strong>Dietary Requirements:</strong>{' '}
                  {dietaryHas === 'Yes' ? dietaryDetails : 'None'}
                </div>
                <div><strong>Declaration Signed:</strong> {declarationName} ({declarationDate})</div>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '8px',
                  border: '1px solid #0284c7',
                  background: '#fff',
                  color: '#0284c7',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Edit / Submit Updated Registration
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* 1. Meeting and Accommodation Information */}
              <div style={cardSectionStyle}>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1.15rem', color: '#0f172a' }}>
                  1. Meeting and Accommodation Information
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', fontSize: '0.9rem', color: '#334155', lineHeight: 1.55 }}>
                  <div>
                    <strong style={{ color: '#0f172a', display: 'block', marginBottom: '4px' }}>Meeting Dates and Times</strong>
                    <div>• <strong>Start:</strong> 14 April 2027 at 08:30 CEST</div>
                    <div>• <strong>End:</strong> 15 April 2027 at 15:30 CEST</div>
                    <div>• <strong>Check-in:</strong> 13 April 2027</div>
                    <div>• <strong>Check-out:</strong> 15 April 2027</div>
                    <div>• Accommodation includes breakfast</div>
                  </div>
                  <div>
                    <strong style={{ color: '#0f172a', display: 'block', marginBottom: '4px' }}>Costs Covered by the Host</strong>
                    <div>• Two nights’ hotel accommodation (13–15 April 2027), including breakfast</div>
                    <div>• Lunch and coffee breaks during both meeting days</div>
                    <div>• One dinner on the first evening</div>
                  </div>
                </div>
                <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid #e2e8f0', fontSize: '0.88rem', color: '#475569', lineHeight: 1.5 }}>
                  <strong style={{ color: '#0f172a' }}>Travel Reimbursement:</strong> Travel expenses will be reimbursed after submission of travel tickets and relevant supporting documentation — <strong>Non-European participants:</strong> up to EUR 1,000 | <strong>European participants:</strong> up to EUR 500. <em>Please note that the final reimbursement arrangements will be confirmed separately.</em>
                </div>
              </div>

              {/* 2. Personal Information */}
              <div style={cardSectionStyle}>
                <h3 style={{ margin: '0 0 14px 0', fontSize: '1.15rem', color: '#0f172a' }}>
                  2. Personal Information
                </h3>

                <div style={{ marginBottom: '16px' }}>
                  <label style={labelStyle}>Title *</label>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {['Dr.', 'Prof.', 'Mr.', 'Ms.', 'Mrs.', 'Other'].map((t) => {
                      const active = titleChoice === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTitleChoice(t)}
                          style={{
                            padding: '8px 16px',
                            borderRadius: '8px',
                            border: active ? '2px solid #0284c7' : '1.5px solid #cbd5e1',
                            backgroundColor: active ? 'rgba(2, 132, 199, 0.1)' : '#fff',
                            color: active ? '#0284c7' : '#334155',
                            fontWeight: active ? 700 : 500,
                            cursor: 'pointer',
                            fontSize: '0.92rem',
                          }}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                  {titleChoice === 'Other' && (
                    <input
                      type="text"
                      placeholder="Specify title"
                      value={titleOther}
                      onChange={(e) => setTitleOther(e.target.value)}
                      style={{ ...inputStyle, marginTop: '10px', maxWidth: '280px' }}
                    />
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={labelStyle}>First Name *</label>
                    <input
                      type="text"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Last Name *</label>
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                  <div>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      placeholder="name@institution.org"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number (with country code) *</label>
                    <input
                      type="tel"
                      placeholder="Example: +47 123 45 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* 3. Home Address */}
              <div style={cardSectionStyle}>
                <h3 style={{ margin: '0 0 14px 0', fontSize: '1.15rem', color: '#0f172a' }}>
                  3. Home Address
                </h3>
                <div style={{ marginBottom: '14px' }}>
                  <label style={labelStyle}>Street Address *</label>
                  <input
                    type="text"
                    placeholder="Street name and number"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                  <div>
                    <label style={labelStyle}>City *</label>
                    <input
                      type="text"
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Country *</label>
                    <input
                      type="text"
                      placeholder="Country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {/* 4. Professional Information */}
              <div style={cardSectionStyle}>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', color: '#0f172a' }}>
                  4. Professional Information
                </h3>
                <label style={labelStyle}>Affiliation *</label>
                <p style={{ margin: '0 0 8px 0', fontSize: '0.85rem', color: '#64748b' }}>
                  Please provide the name of your institution, organization, or company.
                </p>
                <input
                  type="text"
                  placeholder="University / Hospital / Organization"
                  value={affiliation}
                  onChange={(e) => setAffiliation(e.target.value)}
                  style={inputStyle}
                />
              </div>

              {/* 5. Additional Hotel Accommodation */}
              <div style={cardSectionStyle}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', color: '#0f172a' }}>
                  5. Additional Hotel Accommodation
                </h3>
                <p style={{ margin: '0 0 12px 0', fontSize: '0.92rem', color: '#334155' }}>
                  Do you need to reserve additional nights at the hotel (beyond 13–15 April 2027)?
                </p>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                  {(['No', 'Yes'] as const).map((opt) => {
                    const active = extraNights === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setExtraNights(opt)}
                        style={{
                          padding: '9px 22px',
                          borderRadius: '8px',
                          border: active ? '2px solid #0284c7' : '1.5px solid #cbd5e1',
                          backgroundColor: active ? 'rgba(2, 132, 199, 0.1)' : '#fff',
                          color: active ? '#0284c7' : '#334155',
                          fontWeight: active ? 700 : 500,
                          cursor: 'pointer',
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {extraNights === 'Yes' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginTop: '12px', marginBottom: '8px' }}>
                    <div>
                      <label style={labelStyle}>Additional check-in date *</label>
                      <input
                        type="date"
                        value={extraCheckin}
                        onChange={(e) => setExtraCheckin(e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Additional check-out date *</label>
                      <input
                        type="date"
                        value={extraCheckout}
                        onChange={(e) => setExtraCheckout(e.target.value)}
                        style={inputStyle}
                      />
                    </div>
                  </div>
                )}

                <div style={{ fontSize: '0.83rem', color: '#64748b', fontStyle: 'italic' }}>
                  *Additional nights are not included in the covered conference package and will be at the participant’s own expense.
                </div>
              </div>

              {/* 6. Dietary Requirements */}
              <div style={cardSectionStyle}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', color: '#0f172a' }}>
                  6. Dietary Requirements
                </h3>
                <p style={{ margin: '0 0 12px 0', fontSize: '0.92rem', color: '#334155' }}>
                  Do you have any dietary restrictions or special dietary requirements?
                </p>
                <div style={{ display: 'flex', gap: '12px', marginBottom: dietaryHas === 'Yes' ? '12px' : 0 }}>
                  {(['No', 'Yes'] as const).map((opt) => {
                    const active = dietaryHas === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDietaryHas(opt)}
                        style={{
                          padding: '9px 22px',
                          borderRadius: '8px',
                          border: active ? '2px solid #0284c7' : '1.5px solid #cbd5e1',
                          backgroundColor: active ? 'rgba(2, 132, 199, 0.1)' : '#fff',
                          color: active ? '#0284c7' : '#334155',
                          fontWeight: active ? 700 : 500,
                          cursor: 'pointer',
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {dietaryHas === 'Yes' && (
                  <div>
                    <label style={labelStyle}>Please specify *</label>
                    <input
                      type="text"
                      placeholder="e.g., vegetarian, gluten-free, nut allergy..."
                      value={dietaryDetails}
                      onChange={(e) => setDietaryDetails(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                )}
              </div>

              {/* 7. Declaration */}
              <div style={cardSectionStyle}>
                <h3 style={{ margin: '0 0 10px 0', fontSize: '1.15rem', color: '#0f172a' }}>
                  7. Declaration
                </h3>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    cursor: 'pointer',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    backgroundColor: '#fff',
                    border: declarationAccepted ? '1.5px solid #0284c7' : '1.5px solid #cbd5e1',
                    marginBottom: '16px',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={declarationAccepted}
                    onChange={(e) => {
                      setDeclarationAccepted(e.target.checked);
                      if (e.target.checked && !declarationName && (firstName || lastName)) {
                        setDeclarationName(`${firstName.trim()} ${lastName.trim()}`.trim());
                      }
                    }}
                    style={{ marginTop: '4px', width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '0.92rem', lineHeight: 1.55, color: '#1e293b' }}>
                    By submitting this registration form, I confirm my participation in the Consensus Meeting in Oslo and certify that the information provided is accurate and complete. I acknowledge and accept the accommodation, meal, and travel reimbursement arrangements described above.
                  </span>
                </label>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <div>
                    <label style={labelStyle}>Full Name (Digital Signature) *</label>
                    <input
                      type="text"
                      placeholder="Type your full name to sign"
                      value={declarationName}
                      onChange={(e) => setDeclarationName(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Date *</label>
                    <input
                      type="date"
                      value={declarationDate}
                      onChange={(e) => setDeclarationDate(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    color: '#b91c1c',
                    fontSize: '0.92rem',
                    marginBottom: '16px',
                    fontWeight: 500,
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '15px 24px',
                  borderRadius: '12px',
                  border: 'none',
                  backgroundColor: '#0284c7',
                  color: '#ffffff',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  cursor: submitting ? 'wait' : 'pointer',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.3)',
                }}
              >
                {submitting ? 'Submitting Registration...' : 'Submit Registration Form'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
