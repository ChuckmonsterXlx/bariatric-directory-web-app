import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'framer-motion';

const CMCOEMMembershipQuestion = ({ formData, setFormData }) => {
  const [isMember, setIsMember] = useState(formData.is_cmcoem_member);
  const [verifying, setVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);

  const verifyMemberId = async (memberId) => {
    if (!memberId || memberId.length < 10) return;
    
    setVerifying(true);
    setVerificationResult(null);
    
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const memberIdPattern = /^CMCOEM-\d{4}-\d{4,6}$/i;
    let result;
    
    if (!memberIdPattern.test(memberId)) {
        result = { valid: false, error: 'Formato de clave de socio inválido. Use: CMCOEM-AÑO-NÚMERO' };
    } else if (memberId.toUpperCase() === 'CMCOEM-2024-0001') {
        result = { valid: true, member_since: '2021-03-15', membership_status: 'active', membership_tier: 'platinum', verified: true };
    } else if (memberId.toUpperCase() === 'CMCOEM-2023-0123') {
        result = { valid: true, member_since: '2023-01-20', membership_status: 'active', membership_tier: 'gold', verified: true };
    } else {
        result = { valid: false, error: 'Clave de socio no encontrada o membresía inactiva' };
    }
    
    if (result.valid) {
      setVerificationResult({
        success: true,
        message: `✓ Socio verificado. Nivel: ${result.membership_tier}.`,
        tier: result.membership_tier
      });
      
      setFormData({
        ...formData,
        cmcoem_member_verified: true,
        cmcoem_member_since: result.member_since,
        membership_tier: result.membership_tier
      });
    } else {
      setVerificationResult({ success: false, message: result.error });
      setFormData({ ...formData, cmcoem_member_verified: false, membership_tier: null });
    }

    setVerifying(false);
  };
  
  const handleMemberChange = (value) => {
    const isMemberValue = value === 'yes';
    setIsMember(isMemberValue);
    setFormData({ 
        ...formData, 
        is_cmcoem_member: isMemberValue,
        cmcoem_member_id: isMemberValue ? formData.cmcoem_member_id : null,
        cmcoem_member_verified: isMemberValue ? formData.cmcoem_member_verified : false,
        membership_tier: isMemberValue ? formData.membership_tier : null
    });
    if (!isMemberValue) {
        setVerificationResult(null);
    }
  }

  return (
    <div className="cmcoem-membership-section border-2 border-blue-200 bg-blue-50/30 rounded-lg p-6 my-6">
      <div className="flex items-center mb-4">
        <img alt="CMCOEM Logo" class="h-12 mr-3" src="https://images.unsplash.com/photo-1533129747330-480cdf535024" />
        <h3 className="text-xl font-bold text-blue-800">
          Verificación de Membresía CMCOEM
        </h3>
      </div>
      
      <div className="membership-question mb-6">
        <Label className="block text-lg font-medium mb-3">
          ¿Eres socio activo del CMCOEM? *
        </Label>
        
        <RadioGroup onValueChange={handleMemberChange} defaultValue={isMember ? 'yes' : 'no'} className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id="member_yes" />
              <Label htmlFor="member_yes">Sí, soy socio</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id="member_no" />
              <Label htmlFor="member_no">No soy socio</Label>
            </div>
        </RadioGroup>
      </div>
      
      <AnimatePresence>
      {isMember && (
        <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="member-id-section overflow-hidden"
        >
          <Label htmlFor="member_id_input" className="block text-sm font-medium mb-2">
            Clave de Socio CMCOEM *
          </Label>
          
          <div className="flex space-x-2">
            <Input
              id="member_id_input"
              type="text"
              value={formData.cmcoem_member_id || ''}
              onChange={(e) => {
                const value = e.target.value.toUpperCase();
                setFormData({ ...formData, cmcoem_member_id: value });
                setVerificationResult(null);
              }}
              placeholder="CMCOEM-2024-0001"
              maxLength={20}
              disabled={verifying}
            />
            
            <Button
              type="button"
              onClick={() => verifyMemberId(formData.cmcoem_member_id)}
              disabled={!formData.cmcoem_member_id || verifying}
            >
              {verifying ? (
                <><Loader2 className="animate-spin h-5 w-5 mr-2" /> Verificando...</>
              ) : (
                'Verificar'
              )}
            </Button>
          </div>
          
          <p className="text-xs text-gray-500 mt-2">
            Formato: CMCOEM-AÑO-NÚMERO (ej: CMCOEM-2024-0001)
          </p>
          
          <AnimatePresence>
          {verificationResult && (
            <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`mt-4 p-3 rounded-lg text-sm ${
                verificationResult.success 
                    ? 'bg-green-100 border border-green-300 text-green-800' 
                    : 'bg-red-100 border border-red-300 text-red-800'
                }`}>
              <p className="font-medium">
                {verificationResult.message}
              </p>
            </motion.div>
          )}
          </AnimatePresence>
        </motion.div>
      )}
      </AnimatePresence>
      
      <div className="member-benefits mt-6 bg-blue-100/50 rounded-lg p-4">
        <h4 className="font-bold text-blue-900 mb-3">
          ✨ Beneficios de ser Socio Verificado:
        </h4>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-blue-800">
          <li className="flex items-start"><span className="mr-2">✓</span>Badge de "Socio Verificado"</li>
          <li className="flex items-start"><span className="mr-2">✓</span>Prioridad en aprobación</li>
          <li className="flex items-start"><span className="mr-2">✓</span>Mayor visibilidad en búsquedas</li>
          <li className="flex items-start"><span className="mr-2">✓</span>Descuentos en planes Premium</li>
        </ul>
      </div>
    </div>
  );
};

export default CMCOEMMembershipQuestion;