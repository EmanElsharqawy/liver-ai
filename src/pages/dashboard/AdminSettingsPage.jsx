import React, { useState, useEffect } from 'react';
import "../../index.css";

const AdminSettingsPage = () => {
  // --- Active Tab ---
  const [activeTab, setActiveTab] = useState('general');

  // --- General Settings (all states) ---
  const [systemLanguage, setSystemLanguage] = useState('en');
  const [timezone, setTimezone] = useState('cairo');
  const [dateFormat, setDateFormat] = useState('dd/mm/yyyy');
  const [timeFormat, setTimeFormat] = useState('12');
  const [themeMode, setThemeMode] = useState('dark');
  const [accentColor, setAccentColor] = useState('teal');
  const [dashboardDensity, setDashboardDensity] = useState('comfortable');
  const [animations, setAnimations] = useState(true);
  const [autoBackup, setAutoBackup] = useState('weekly');
  const [dataRetention, setDataRetention] = useState('2years');
  const [anonymizeData, setAnonymizeData] = useState(true);
  const [autoCleanLogs, setAutoCleanLogs] = useState(false);
  const [cacheDuration, setCacheDuration] = useState('30min');
  const [apiRateLimit, setApiRateLimit] = useState('500');
  const [lazyLoading, setLazyLoading] = useState(true);
  const [compressData, setCompressData] = useState(true);

  // --- AI Settings ---
  const [activeModel, setActiveModel] = useState('ensemble');
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);
  const [predictionMode, setPredictionMode] = useState('balanced');
  const [autoRetrain, setAutoRetrain] = useState(true);
  const [trainSplit, setTrainSplit] = useState(80);
  const [crossValidation, setCrossValidation] = useState('5');
  const [featureSelection, setFeatureSelection] = useState('auto');
  const [featureEngineering, setFeatureEngineering] = useState(true);
  const [showConfidence, setShowConfidence] = useState(true);
  const [showFeatureImportance, setShowFeatureImportance] = useState(true);
  const [showCounterfactuals, setShowCounterfactuals] = useState(false);
  const [explanationLevel, setExplanationLevel] = useState('detailed');
  const [performanceAlerts, setPerformanceAlerts] = useState(true);
  const [accuracyThreshold, setAccuracyThreshold] = useState('80');
  const [driftDetection, setDriftDetection] = useState(true);
  const [monitoringFrequency, setMonitoringFrequency] = useState('weekly');

  // --- Security Settings ---
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('60');
  const [passwordPolicy, setPasswordPolicy] = useState(true);
  const [maxLoginAttempts, setMaxLoginAttempts] = useState('5');
  const [encryptAtRest, setEncryptAtRest] = useState(true);
  const [encryptInTransit, setEncryptInTransit] = useState(true);
  const [encryptionAlgorithm, setEncryptionAlgorithm] = useState('aes256');
  const [keyRotation, setKeyRotation] = useState('90');
  const [defaultUserRole, setDefaultUserRole] = useState('analyst');
  const [ipWhitelisting, setIpWhitelisting] = useState(false);
  const [auditLogging, setAuditLogging] = useState(true);
  const [sessionManagement, setSessionManagement] = useState('single');
  const [hipaaEnabled, setHipaaEnabled] = useState(true);
  const [gdprEnabled, setGdprEnabled] = useState(true);
  const [dataRetentionPolicy, setDataRetentionPolicy] = useState('gdpr');
  const [consentManagement, setConsentManagement] = useState(true);

  // --- Notifications Settings ---
  const [emailSystemAlerts, setEmailSystemAlerts] = useState(true);
  const [emailCaseUpdates, setEmailCaseUpdates] = useState(true);
  const [emailSecurityAlerts, setEmailSecurityAlerts] = useState(true);
  const [emailWeeklyReports, setEmailWeeklyReports] = useState(false);
  const [inAppRealtime, setInAppRealtime] = useState(true);
  const [inAppSound, setInAppSound] = useState(false);
  const [notificationPosition, setNotificationPosition] = useState('bottom-right');
  const [autoDismissTime, setAutoDismissTime] = useState('5');
  const [pushCritical, setPushCritical] = useState(true);
  const [pushMobile, setPushMobile] = useState(true);
  const [pushBrowser, setPushBrowser] = useState(false);
  const [quietHours, setQuietHours] = useState('none');
  const [highRiskThreshold, setHighRiskThreshold] = useState('85');
  const [systemErrorsAlerts, setSystemErrorsAlerts] = useState('critical');
  const [performanceAlertsEnabled, setPerformanceAlertsEnabled] = useState(true);
  const [dataQualityAlerts, setDataQualityAlerts] = useState(true);

  // --- Integration Settings ---
  const [epicEnabled, setEpicEnabled] = useState(true);
  const [cernerEnabled, setCernerEnabled] = useState(false);
  const [syncFrequency, setSyncFrequency] = useState('hourly');
  const [autoSyncPatient, setAutoSyncPatient] = useState(true);
  const [labCorp, setLabCorp] = useState(true);
  const [questDiagnostics, setQuestDiagnostics] = useState(true);
  const [labDataFormat, setLabDataFormat] = useState('fhir');
  const [autoImportResults, setAutoImportResults] = useState(true);
  const [pacsIntegration, setPacsIntegration] = useState(true);
  const [dicomServer, setDicomServer] = useState('pacs.hospital.org');
  const [imageCompression, setImageCompression] = useState('high');
  const [autoFetchImages, setAutoFetchImages] = useState(true);
  const [apiBaseUrl, setApiBaseUrl] = useState('https://api.livercare.ai');
  const [apiVersion, setApiVersion] = useState('v2');
  const [enableWebhooks, setEnableWebhooks] = useState(true);
  const [requestTimeout, setRequestTimeout] = useState('10');

  // --- Advanced Settings ---
  const [logLevel, setLogLevel] = useState('info');
  const [debugMode, setDebugMode] = useState(false);
  const [databaseEngine, setDatabaseEngine] = useState('mysql');
  const [cacheEngine, setCacheEngine] = useState('redis');
  const [backupLocation, setBackupLocation] = useState('aws');
  const [incrementalBackups, setIncrementalBackups] = useState(true);
  const [backupRetention, setBackupRetention] = useState('30days');
  const [maintenanceWindow, setMaintenanceWindow] = useState('sat-3am');
  const [autoUpdates, setAutoUpdates] = useState(false);
  const [dbOptimization, setDbOptimization] = useState('monthly');

  // Load saved settings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('adminSettings');
    if (saved) {
      try {
        const settings = JSON.parse(saved);
        // Apply simple state setters (only for existence, skip full mapping for brevity)
        Object.keys(settings).forEach(key => {
          const setterName = `set${key.charAt(0).toUpperCase() + key.slice(1)}`;
          const setter = eval(setterName);
          if (typeof setter === 'function') setter(settings[key]);
        });
      } catch (e) { console.error(e); }
    }
  }, []);

  const handleSaveAll = () => {
    const allSettings = {
      systemLanguage, timezone, dateFormat, timeFormat, themeMode, accentColor,
      dashboardDensity, animations, autoBackup, dataRetention, anonymizeData,
      autoCleanLogs, cacheDuration, apiRateLimit, lazyLoading, compressData,
      activeModel, confidenceThreshold, predictionMode, autoRetrain, trainSplit,
      crossValidation, featureSelection, featureEngineering, showConfidence,
      showFeatureImportance, showCounterfactuals, explanationLevel,
      performanceAlerts, accuracyThreshold, driftDetection, monitoringFrequency,
      twoFactor, sessionTimeout, passwordPolicy, maxLoginAttempts, encryptAtRest,
      encryptInTransit, encryptionAlgorithm, keyRotation, defaultUserRole,
      ipWhitelisting, auditLogging, sessionManagement, hipaaEnabled, gdprEnabled,
      dataRetentionPolicy, consentManagement, emailSystemAlerts, emailCaseUpdates,
      emailSecurityAlerts, emailWeeklyReports, inAppRealtime, inAppSound,
      notificationPosition, autoDismissTime, pushCritical, pushMobile, pushBrowser,
      quietHours, highRiskThreshold, systemErrorsAlerts, performanceAlertsEnabled,
      dataQualityAlerts, epicEnabled, cernerEnabled, syncFrequency, autoSyncPatient,
      labCorp, questDiagnostics, labDataFormat, autoImportResults, pacsIntegration,
      dicomServer, imageCompression, autoFetchImages, apiBaseUrl, apiVersion,
      enableWebhooks, requestTimeout, logLevel, debugMode, databaseEngine, cacheEngine,
      backupLocation, incrementalBackups, backupRetention, maintenanceWindow,
      autoUpdates, dbOptimization
    };
    localStorage.setItem('adminSettings', JSON.stringify(allSettings));
    alert('All settings saved successfully!');
  };

  const handleReset = () => {
    if (window.confirm('Reset all settings to default values?')) {
      localStorage.removeItem('adminSettings');
      window.location.reload();
    }
  };

  const handleResetDefaults = () => {
    if (window.confirm('Reset ALL settings to factory defaults? This action cannot be undone.')) {
      localStorage.removeItem('adminSettings');
      window.location.reload();
    }
  };

  const handleDeleteAllData = () => {
    const step1 = window.confirm('WARNING: This will permanently delete ALL data including patient records, cases, and reports. Type "DELETE" to confirm.');
    if (step1) {
      const confirmText = window.prompt('Type "DELETE" to confirm permanent deletion:');
      if (confirmText === 'DELETE') {
        alert('All data deletion initiated. This may take several minutes.');
        // Call API endpoint here
      }
    }
  };

  const getAccentClass = (color) => {
    const map = { teal: 'bg-accent-teal', blue: 'bg-accent-blue', purple: 'bg-purple-500', green: 'bg-green-500', orange: 'bg-orange-500' };
    return map[color] || 'bg-accent-teal';
  };

  // Reusable components for settings layout
  const SectionCard = ({ icon, iconBg, title, desc, children, neon = false }) => (
    <div className={`glass-card p-6 rounded-2xl settings-card ${neon ? 'neon-border' : ''}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
          <span className="material-symbols-outlined text-accent-teal">{icon}</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-sm text-slate-400">{desc}</p>
        </div>
      </div>
      {children}
    </div>
  );

  const Toggle = ({ label, subtext, checked, onChange }) => (
    <div className="flex items-center justify-between">
      <div><label className="text-sm font-medium text-slate-300">{label}</label>{subtext && <p className="text-xs text-slate-500">{subtext}</p>}</div>
      <label className="toggle-switch"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} /><span className="toggle-bg"></span><span className="toggle-dot"></span></label>
    </div>
  );

  const Select = ({ label, value, onChange, options }) => (
    <div><label className="block text-sm font-medium text-slate-300 mb-2">{label}</label><select value={value} onChange={onChange} className="form-select">{options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></div>
  );

  const Slider = ({ label, min, max, value, onChange, leftLabel, rightLabel }) => (
    <div><label className="block text-sm font-medium text-slate-300 mb-2">{label}</label><input type="range" min={min} max={max} value={value} onChange={onChange} className="w-full h-2 bg-deep-navy rounded-lg cursor-pointer" /><div className="flex justify-between text-xs text-slate-500 mt-1"><span>{leftLabel}</span><span className="text-accent-teal">{value}%</span><span>{rightLabel}</span></div></div>
  );

  // Render the active tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="max-w-7xl mx-auto"><h2 className="text-2xl font-bold text-white mb-6">General Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard icon="tune" iconBg="bg-accent-teal/10" title="System Preferences" desc="Configure basic system settings">
                <div className="space-y-6"><Select label="System Language" value={systemLanguage} onChange={e => setSystemLanguage(e.target.value)} options={[{value:'en',label:'English'},{value:'ar',label:'العربية'},{value:'fr',label:'Français'}]} />
                <Select label="Timezone" value={timezone} onChange={e => setTimezone(e.target.value)} options={[{value:'utc',label:'UTC'},{value:'cairo',label:'Africa/Cairo (Egypt)'},{value:'riyadh',label:'Asia/Riyadh (Saudi Arabia)'}]} />
                <Select label="Date Format" value={dateFormat} onChange={e => setDateFormat(e.target.value)} options={[{value:'mm/dd/yyyy',label:'MM/DD/YYYY'},{value:'dd/mm/yyyy',label:'DD/MM/YYYY'},{value:'yyyy-mm-dd',label:'YYYY-MM-DD'}]} />
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Time Format</label><div className="flex gap-4"><label className="flex items-center gap-2"><input type="radio" name="timeFormat" value="12" checked={timeFormat === '12'} onChange={() => setTimeFormat('12')} className="rounded-full border-white/20 bg-deep-navy" /><span className="text-sm text-slate-400">12-hour</span></label><label className="flex items-center gap-2"><input type="radio" name="timeFormat" value="24" checked={timeFormat === '24'} onChange={() => setTimeFormat('24')} className="rounded-full border-white/20 bg-deep-navy" /><span className="text-sm text-slate-400">24-hour</span></label></div></div></div>
              </SectionCard>
              <SectionCard icon="palette" iconBg="bg-accent-blue/10" title="Display Settings" desc="Customize the interface appearance">
                <div className="space-y-6"><div><label className="block text-sm font-medium text-slate-300 mb-2">Theme Mode</label><div className="flex gap-4">{['dark','light','auto'].map(m => (<label key={m} className="flex items-center gap-2"><input type="radio" name="theme" value={m} checked={themeMode === m} onChange={() => setThemeMode(m)} className="rounded-full" /><span className="text-sm text-slate-400">{m.charAt(0).toUpperCase()+m.slice(1)}</span></label>))}</div></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Accent Color</label><div className="flex gap-3">{['teal','blue','purple','green','orange'].map(c => (<button key={c} onClick={() => setAccentColor(c)} className={`w-8 h-8 rounded-full ${getAccentClass(c)} border-2 ${accentColor === c ? 'border-accent-teal' : 'border-white/10'}`}></button>))}</div></div>
                <Select label="Dashboard Density" value={dashboardDensity} onChange={e => setDashboardDensity(e.target.value)} options={[{value:'comfortable',label:'Comfortable'},{value:'compact',label:'Compact'},{value:'spacious',label:'Spacious'}]} />
                <Toggle label="Animations" subtext="Enable interface animations" checked={animations} onChange={setAnimations} /></div>
              </SectionCard>
              <SectionCard icon="database" iconBg="bg-success/10" title="Data Management" desc="Configure data handling and storage">
                <div className="space-y-6"><Select label="Auto-backup Schedule" value={autoBackup} onChange={e => setAutoBackup(e.target.value)} options={[{value:'daily',label:'Daily'},{value:'weekly',label:'Weekly'},{value:'monthly',label:'Monthly'},{value:'disabled',label:'Disabled'}]} />
                <Select label="Data Retention Period" value={dataRetention} onChange={e => setDataRetention(e.target.value)} options={[{value:'1year',label:'1 Year'},{value:'2years',label:'2 Years'},{value:'5years',label:'5 Years'},{value:'forever',label:'Forever'}]} />
                <Toggle label="Anonymize Data" subtext="Remove personal identifiers" checked={anonymizeData} onChange={setAnonymizeData} />
                <Toggle label="Auto-clean Logs" subtext="Remove old log files automatically" checked={autoCleanLogs} onChange={setAutoCleanLogs} /></div>
              </SectionCard>
              <SectionCard icon="speed" iconBg="bg-warning/10" title="Performance" desc="Optimize system performance" neon>
                <div className="space-y-6"><Select label="Cache Duration" value={cacheDuration} onChange={e => setCacheDuration(e.target.value)} options={[{value:'5min',label:'5 Minutes'},{value:'15min',label:'15 Minutes'},{value:'30min',label:'30 Minutes'},{value:'1hour',label:'1 Hour'},{value:'disabled',label:'Disabled'}]} />
                <Select label="API Rate Limit" value={apiRateLimit} onChange={e => setApiRateLimit(e.target.value)} options={[{value:'100',label:'100 /min'},{value:'500',label:'500 /min'},{value:'1000',label:'1000 /min'},{value:'unlimited',label:'Unlimited'}]} />
                <Toggle label="Lazy Loading" subtext="Load images on demand" checked={lazyLoading} onChange={setLazyLoading} />
                <Toggle label="Compress Data" subtext="Reduce data transfer size" checked={compressData} onChange={setCompressData} /></div>
              </SectionCard>
            </div>
          </div>
        );
      case 'ai':
        return (
          <div className="max-w-7xl mx-auto"><h2 className="text-2xl font-bold text-white mb-6">AI Model Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard icon="psychology" iconBg="bg-accent-teal/10" title="Model Configuration" desc="Configure AI model parameters">
                <div className="space-y-6"><Select label="Active Model" value={activeModel} onChange={e => setActiveModel(e.target.value)} options={[{value:'ensemble',label:'Ensemble v2.1.4'},{value:'xgboost',label:'XGBoost v3.0.1'}]} />
                <Slider label="Confidence Threshold" min={50} max={99} value={confidenceThreshold} onChange={e => setConfidenceThreshold(parseInt(e.target.value))} leftLabel="More sensitive" rightLabel="More specific" />
                <Select label="Prediction Mode" value={predictionMode} onChange={e => setPredictionMode(e.target.value)} options={[{value:'balanced',label:'Balanced'},{value:'sensitive',label:'High Sensitivity'},{value:'specific',label:'High Specificity'}]} />
                <Toggle label="Auto-retrain Model" subtext="Retrain with new data weekly" checked={autoRetrain} onChange={setAutoRetrain} /></div>
              </SectionCard>
              <SectionCard icon="model_training" iconBg="bg-accent-blue/10" title="Training Settings" desc="Configure model training parameters">
                <div className="space-y-6"><Slider label="Training Data Split" min={60} max={90} value={trainSplit} onChange={e => setTrainSplit(parseInt(e.target.value))} leftLabel="60% Training" rightLabel="90% Training" />
                <Select label="Cross-validation Folds" value={crossValidation} onChange={e => setCrossValidation(e.target.value)} options={[{value:'3',label:'3-fold'},{value:'5',label:'5-fold'},{value:'10',label:'10-fold'}]} />
                <Select label="Feature Selection" value={featureSelection} onChange={e => setFeatureSelection(e.target.value)} options={[{value:'auto',label:'Automatic'},{value:'manual',label:'Manual'},{value:'all',label:'Use All'}]} />
                <Toggle label="Feature Engineering" subtext="Automatically create new features" checked={featureEngineering} onChange={setFeatureEngineering} /></div>
              </SectionCard>
              <SectionCard icon="insights" iconBg="bg-success/10" title="Explainability" desc="Configure AI explanation settings">
                <div className="space-y-6"><Toggle label="Show AI Confidence" subtext="Display prediction confidence scores" checked={showConfidence} onChange={setShowConfidence} />
                <Toggle label="Feature Importance" subtext="Show which features influenced predictions" checked={showFeatureImportance} onChange={setShowFeatureImportance} />
                <Toggle label="Counterfactuals" subtext="Show what would change the prediction" checked={showCounterfactuals} onChange={setShowCounterfactuals} />
                <Select label="Explanation Detail Level" value={explanationLevel} onChange={e => setExplanationLevel(e.target.value)} options={[{value:'simple',label:'Simple (Patients)'},{value:'detailed',label:'Detailed (Doctors)'},{value:'technical',label:'Technical (Researchers)'}]} /></div>
              </SectionCard>
              <SectionCard icon="monitoring" iconBg="bg-warning/10" title="Model Monitoring" desc="Monitor model performance" neon>
                <div className="space-y-6"><Toggle label="Performance Alerts" subtext="Alert when accuracy drops below threshold" checked={performanceAlerts} onChange={setPerformanceAlerts} />
                <Select label="Accuracy Alert Threshold" value={accuracyThreshold} onChange={e => setAccuracyThreshold(e.target.value)} options={[{value:'70',label:'70%'},{value:'75',label:'75%'},{value:'80',label:'80%'},{value:'85',label:'85%'}]} />
                <Toggle label="Data Drift Detection" subtext="Monitor input data distribution changes" checked={driftDetection} onChange={setDriftDetection} />
                <Select label="Monitoring Frequency" value={monitoringFrequency} onChange={e => setMonitoringFrequency(e.target.value)} options={[{value:'daily',label:'Daily'},{value:'weekly',label:'Weekly'},{value:'monthly',label:'Monthly'}]} /></div>
              </SectionCard>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="max-w-7xl mx-auto"><h2 className="text-2xl font-bold text-white mb-6">Security Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard icon="lock" iconBg="bg-accent-teal/10" title="Authentication" desc="Configure login and security settings">
                <div className="space-y-6"><Toggle label="Two-Factor Authentication" subtext="Require 2FA for all users" checked={twoFactor} onChange={setTwoFactor} />
                <Select label="Session Timeout" value={sessionTimeout} onChange={e => setSessionTimeout(e.target.value)} options={[{value:'15',label:'15 min'},{value:'30',label:'30 min'},{value:'60',label:'1 hour'},{value:'120',label:'2 hours'}]} />
                <Toggle label="Password Policy" subtext="Enforce strong passwords" checked={passwordPolicy} onChange={setPasswordPolicy} />
                <Select label="Max Login Attempts" value={maxLoginAttempts} onChange={e => setMaxLoginAttempts(e.target.value)} options={[{value:'3',label:'3 attempts'},{value:'5',label:'5 attempts'},{value:'10',label:'10 attempts'},{value:'unlimited',label:'Unlimited'}]} /></div>
              </SectionCard>
              <SectionCard icon="enhanced_encryption" iconBg="bg-accent-blue/10" title="Data Encryption" desc="Configure data protection settings">
                <div className="space-y-6"><Toggle label="Encrypt Data at Rest" subtext="Encrypt stored data" checked={encryptAtRest} onChange={setEncryptAtRest} />
                <Toggle label="Encrypt Data in Transit" subtext="Use TLS/SSL for all connections" checked={encryptInTransit} onChange={setEncryptInTransit} />
                <Select label="Encryption Algorithm" value={encryptionAlgorithm} onChange={e => setEncryptionAlgorithm(e.target.value)} options={[{value:'aes256',label:'AES-256'},{value:'aes128',label:'AES-128'},{value:'chacha20',label:'ChaCha20'}]} />
                <Select label="Key Rotation Period" value={keyRotation} onChange={e => setKeyRotation(e.target.value)} options={[{value:'30',label:'30 days'},{value:'90',label:'90 days'},{value:'180',label:'180 days'},{value:'365',label:'365 days'}]} /></div>
              </SectionCard>
              <SectionCard icon="shield" iconBg="bg-success/10" title="Access Control" desc="Manage user permissions and roles">
                <div className="space-y-6"><Select label="Default User Role" value={defaultUserRole} onChange={e => setDefaultUserRole(e.target.value)} options={[{value:'viewer',label:'Viewer'},{value:'analyst',label:'Analyst'},{value:'doctor',label:'Doctor'},{value:'admin',label:'Administrator'}]} />
                <Toggle label="IP Whitelisting" subtext="Restrict access to specific IPs" checked={ipWhitelisting} onChange={setIpWhitelisting} />
                <Toggle label="Audit Logging" subtext="Log all user activities" checked={auditLogging} onChange={setAuditLogging} />
                <Select label="Session Management" value={sessionManagement} onChange={e => setSessionManagement(e.target.value)} options={[{value:'single',label:'Single session per user'},{value:'multiple',label:'Multiple sessions allowed'}]} /></div>
              </SectionCard>
              <SectionCard icon="gavel" iconBg="bg-warning/10" title="Compliance" desc="Configure compliance settings" neon>
                <div className="space-y-6"><Toggle label="HIPAA Compliance" subtext="Enable HIPAA security measures" checked={hipaaEnabled} onChange={setHipaaEnabled} />
                <Toggle label="GDPR Compliance" subtext="Enable GDPR data protection" checked={gdprEnabled} onChange={setGdprEnabled} />
                <Select label="Data Retention Policy" value={dataRetentionPolicy} onChange={e => setDataRetentionPolicy(e.target.value)} options={[{value:'hipaa',label:'HIPAA (6 years)'},{value:'gdpr',label:'GDPR (User-controlled)'},{value:'custom',label:'Custom'}]} />
                <Toggle label="Consent Management" subtext="Require user consent for data" checked={consentManagement} onChange={setConsentManagement} /></div>
              </SectionCard>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="max-w-7xl mx-auto"><h2 className="text-2xl font-bold text-white mb-6">Notification Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard icon="mail" iconBg="bg-accent-teal/10" title="Email Notifications" desc="Configure email alerts and updates">
                <div className="space-y-6"><Toggle label="System Alerts" subtext="System status and maintenance" checked={emailSystemAlerts} onChange={setEmailSystemAlerts} />
                <Toggle label="Case Updates" subtext="New cases and analysis results" checked={emailCaseUpdates} onChange={setEmailCaseUpdates} />
                <Toggle label="Security Alerts" subtext="Login attempts and security events" checked={emailSecurityAlerts} onChange={setEmailSecurityAlerts} />
                <Toggle label="Weekly Reports" subtext="Weekly summary and statistics" checked={emailWeeklyReports} onChange={setEmailWeeklyReports} /></div>
              </SectionCard>
              <SectionCard icon="notifications" iconBg="bg-accent-blue/10" title="In-App Notifications" desc="Configure dashboard notifications">
                <div className="space-y-6"><Toggle label="Real-time Alerts" subtext="Immediate notifications" checked={inAppRealtime} onChange={setInAppRealtime} />
                <Toggle label="Sound Effects" subtext="Play sound for important alerts" checked={inAppSound} onChange={setInAppSound} />
                <Select label="Notification Position" value={notificationPosition} onChange={e => setNotificationPosition(e.target.value)} options={[{value:'top-right',label:'Top Right'},{value:'top-left',label:'Top Left'},{value:'bottom-right',label:'Bottom Right'},{value:'bottom-left',label:'Bottom Left'}]} />
                <Select label="Auto-dismiss Time" value={autoDismissTime} onChange={e => setAutoDismissTime(e.target.value)} options={[{value:'3',label:'3 sec'},{value:'5',label:'5 sec'},{value:'10',label:'10 sec'},{value:'never',label:'Never'}]} /></div>
              </SectionCard>
              <SectionCard icon="notifications_active" iconBg="bg-success/10" title="Push Notifications" desc="Mobile and browser push alerts">
                <div className="space-y-6"><Toggle label="Critical Alerts" subtext="High priority system alerts" checked={pushCritical} onChange={setPushCritical} />
                <Toggle label="Mobile Notifications" subtext="Send to mobile devices" checked={pushMobile} onChange={setPushMobile} />
                <Toggle label="Browser Notifications" subtext="Desktop browser alerts" checked={pushBrowser} onChange={setPushBrowser} />
                <Select label="Quiet Hours" value={quietHours} onChange={e => setQuietHours(e.target.value)} options={[{value:'none',label:'Disabled'},{value:'night',label:'10 PM – 7 AM'},{value:'custom',label:'Custom'}]} /></div>
              </SectionCard>
              <SectionCard icon="warning" iconBg="bg-warning/10" title="Alert Thresholds" desc="Configure when to send alerts" neon>
                <div className="space-y-6"><Select label="High Risk Cases" value={highRiskThreshold} onChange={e => setHighRiskThreshold(e.target.value)} options={[{value:'90',label:'>90% confidence'},{value:'85',label:'>85% confidence'},{value:'80',label:'>80% confidence'}]} />
                <Select label="System Errors" value={systemErrorsAlerts} onChange={e => setSystemErrorsAlerts(e.target.value)} options={[{value:'all',label:'All errors'},{value:'critical',label:'Critical only'},{value:'major',label:'Major and critical'}]} />
                <Toggle label="Performance Alerts" subtext="System performance warnings" checked={performanceAlertsEnabled} onChange={setPerformanceAlertsEnabled} />
                <Toggle label="Data Quality Alerts" subtext="Missing or invalid data" checked={dataQualityAlerts} onChange={setDataQualityAlerts} /></div>
              </SectionCard>
            </div>
          </div>
        );
      case 'integration':
        return (
          <div className="max-w-7xl mx-auto"><h2 className="text-2xl font-bold text-white mb-6">Integration Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard icon="medical_services" iconBg="bg-accent-teal/10" title="EHR Integration" desc="Connect to Electronic Health Records">
                <div className="space-y-6"><Toggle label="Epic Systems" subtext="Connect to Epic EHR" checked={epicEnabled} onChange={setEpicEnabled} />
                <Toggle label="Cerner" subtext="Connect to Cerner EHR" checked={cernerEnabled} onChange={setCernerEnabled} />
                <Select label="Sync Frequency" value={syncFrequency} onChange={e => setSyncFrequency(e.target.value)} options={[{value:'realtime',label:'Real-time'},{value:'hourly',label:'Hourly'},{value:'daily',label:'Daily'},{value:'manual',label:'Manual'}]} />
                <Toggle label="Auto-sync Patient Data" subtext="Automatically import new records" checked={autoSyncPatient} onChange={setAutoSyncPatient} /></div>
              </SectionCard>
              <SectionCard icon="science" iconBg="bg-accent-blue/10" title="Lab Systems" desc="Connect to laboratory systems">
                <div className="space-y-6"><Toggle label="LabCorp" subtext="Connect to LabCorp" checked={labCorp} onChange={setLabCorp} />
                <Toggle label="Quest Diagnostics" subtext="Connect to Quest" checked={questDiagnostics} onChange={setQuestDiagnostics} />
                <Select label="Data Format" value={labDataFormat} onChange={e => setLabDataFormat(e.target.value)} options={[{value:'hl7',label:'HL7'},{value:'fhir',label:'FHIR'},{value:'csv',label:'CSV'},{value:'xml',label:'XML'}]} />
                <Toggle label="Auto-import Results" subtext="Import lab results automatically" checked={autoImportResults} onChange={setAutoImportResults} /></div>
              </SectionCard>
              <SectionCard icon="radiology" iconBg="bg-success/10" title="Imaging Systems" desc="Connect to medical imaging systems">
                <div className="space-y-6"><Toggle label="PACS Integration" subtext="Connect to Picture Archiving systems" checked={pacsIntegration} onChange={setPacsIntegration} />
                <Select label="Image Compression" value={imageCompression} onChange={e => setImageCompression(e.target.value)} options={[{value:'lossless',label:'Lossless'},{value:'high',label:'High'},{value:'medium',label:'Medium'},{value:'low',label:'Low'}]} />
                <Toggle label="Auto-fetch Images" subtext="Download images automatically" checked={autoFetchImages} onChange={setAutoFetchImages} /></div>
              </SectionCard>
              <SectionCard icon="api" iconBg="bg-warning/10" title="API Configuration" desc="Configure external API connections" neon>
                <div className="space-y-6"><div><label className="block text-sm font-medium text-slate-300 mb-2">API Base URL</label><input type="text" value={apiBaseUrl} onChange={e => setApiBaseUrl(e.target.value)} className="form-input" /></div>
                <Select label="API Version" value={apiVersion} onChange={e => setApiVersion(e.target.value)} options={[{value:'v1',label:'v1.0'},{value:'v2',label:'v2.0'},{value:'v3',label:'v3.0'}]} />
                <Toggle label="Enable Webhooks" subtext="Send event notifications" checked={enableWebhooks} onChange={setEnableWebhooks} />
                <Select label="Request Timeout" value={requestTimeout} onChange={e => setRequestTimeout(e.target.value)} options={[{value:'5',label:'5 sec'},{value:'10',label:'10 sec'},{value:'30',label:'30 sec'},{value:'60',label:'60 sec'}]} /></div>
              </SectionCard>
            </div>
          </div>
        );
      case 'advanced':
        return (
          <div className="max-w-7xl mx-auto"><h2 className="text-2xl font-bold text-white mb-6">Advanced Settings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SectionCard icon="settings_suggest" iconBg="bg-accent-teal/10" title="System Configuration" desc="Advanced system settings">
                <div className="space-y-6"><Select label="Log Level" value={logLevel} onChange={e => setLogLevel(e.target.value)} options={[{value:'debug',label:'Debug'},{value:'info',label:'Info'},{value:'warning',label:'Warning'},{value:'error',label:'Error'},{value:'critical',label:'Critical'}]} />
                <Toggle label="Debug Mode" subtext="Enable detailed debugging" checked={debugMode} onChange={setDebugMode} />
                <Select label="Database Engine" value={databaseEngine} onChange={e => setDatabaseEngine(e.target.value)} options={[{value:'postgresql',label:'PostgreSQL'},{value:'mysql',label:'MySQL'},{value:'mongodb',label:'MongoDB'},{value:'sqlite',label:'SQLite'}]} />
                <Select label="Cache Engine" value={cacheEngine} onChange={e => setCacheEngine(e.target.value)} options={[{value:'redis',label:'Redis'},{value:'memcached',label:'Memcached'},{value:'local',label:'Local Memory'}]} /></div>
              </SectionCard>
              <SectionCard icon="backup" iconBg="bg-accent-blue/10" title="Backup & Recovery" desc="Configure backup settings">
                <div className="space-y-6"><Select label="Backup Location" value={backupLocation} onChange={e => setBackupLocation(e.target.value)} options={[{value:'local',label:'Local Server'},{value:'aws',label:'AWS S3'},{value:'azure',label:'Azure Blob'},{value:'google',label:'Google Cloud'}]} />
                <Toggle label="Incremental Backups" subtext="Backup only changed data" checked={incrementalBackups} onChange={setIncrementalBackups} />
                <Select label="Retention Policy" value={backupRetention} onChange={e => setBackupRetention(e.target.value)} options={[{value:'7days',label:'7 days'},{value:'30days',label:'30 days'},{value:'90days',label:'90 days'},{value:'1year',label:'1 year'}]} />
                <button className="btn-secondary w-full flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">backup</span>Create Manual Backup</button></div>
              </SectionCard>
              <SectionCard icon="engineering" iconBg="bg-success/10" title="Maintenance" desc="System maintenance settings">
                <div className="space-y-6"><Select label="Maintenance Window" value={maintenanceWindow} onChange={e => setMaintenanceWindow(e.target.value)} options={[{value:'sun-2am',label:'Sunday 2:00 AM'},{value:'sat-3am',label:'Saturday 3:00 AM'},{value:'daily-1am',label:'Daily 1:00 AM'},{value:'manual',label:'Manual Only'}]} />
                <Toggle label="Auto-updates" subtext="Automatically apply updates" checked={autoUpdates} onChange={setAutoUpdates} />
                <Select label="Database Optimization" value={dbOptimization} onChange={e => setDbOptimization(e.target.value)} options={[{value:'weekly',label:'Weekly'},{value:'monthly',label:'Monthly'},{value:'quarterly',label:'Quarterly'},{value:'manual',label:'Manual'}]} />
                <button className="btn-secondary w-full flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">cleaning_services</span>Run System Cleanup</button></div>
              </SectionCard>
              <SectionCard icon="dangerous" iconBg="bg-danger/10" title="Danger Zone" desc="Irreversible actions — use with caution" neon>
                <div className="space-y-6"><div><label className="block text-sm font-medium text-slate-300 mb-2">Export All Data</label><p className="text-xs text-slate-500 mb-3">Download complete system data</p><button className="btn-secondary w-full flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">download</span>Export Data</button></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Reset to Defaults</label><p className="text-xs text-slate-500 mb-3">Reset all settings to factory defaults</p><button onClick={handleResetDefaults} className="btn-secondary w-full flex items-center justify-center gap-2 text-warning"><span className="material-symbols-outlined text-sm">restart_alt</span>Reset All Settings</button></div>
                <div><label className="block text-sm font-medium text-slate-300 mb-2">Delete All Data</label><p className="text-xs text-slate-500 mb-3">Permanently delete all system data</p><button onClick={handleDeleteAllData} className="w-full px-6 py-3 bg-danger/20 text-danger font-bold rounded-xl hover:bg-danger/30 transition-colors flex items-center justify-center gap-2"><span className="material-symbols-outlined text-sm">delete_forever</span>Delete All Data</button></div></div>
              </SectionCard>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <main className="pt-24 pl-24 lg:pl-72 pr-6 pb-6">
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">System Settings</h1>
            <p className="text-slate-400">Configure and manage all system settings and preferences</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={handleSaveAll} className="btn-primary flex items-center gap-2"><span className="material-symbols-outlined text-sm">save</span>Save All Changes</button>
            <button onClick={handleReset} className="btn-secondary flex items-center gap-2"><span className="material-symbols-outlined text-sm">restart_alt</span>Reset</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="glass-card rounded-2xl p-2">
          <div className="flex flex-wrap gap-2">
            {['general','ai','security','notifications','integration','advanced'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`tab-btn ${activeTab === tab ? 'active' : ''}`}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {renderTabContent()}
    </main>
  );
};

export default AdminSettingsPage;