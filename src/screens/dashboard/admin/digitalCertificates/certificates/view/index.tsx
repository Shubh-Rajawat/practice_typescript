import React from 'react';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Panel, Loader, Avatar, Tag, ButtonToolbar, IconButton, Placeholder, Message } from 'rsuite';
import { VscEdit, VscTrash, VscCheck } from 'react-icons/vsc';

// --- Import your new API functions ---
// (Assuming they are exported from this path)
import { getSignaturesByUser, getSignatureImage } from '@/api/certificate';

// --- TypeScript Interfaces ---
interface Signature {
  signatureId: string;
  type: 'personal' | 'officialRole';
  status: 'active' | 'pending' | 'expired' | 'revoked';
  expiresAt: string;
}

interface User {
  userId: string;
  username: string;
  email: string;
  avatarUrl?: string; // Optional avatar URL
}

// --- A reusable Signature Image component ---
// This component uses your getSignatureImage API function
const SignatureImageDisplay: React.FC<{ signatureId: string }> = ({ signatureId }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let objectUrl: string;
    const fetchImage = async () => {
      try {
        setIsLoading(true);
        const imageBlob = await getSignatureImage(signatureId);
        objectUrl = URL.createObjectURL(imageBlob);
        setImageUrl(objectUrl);
      } catch (error) {
        console.error("Failed to load signature image", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchImage();

    // Cleanup to prevent memory leaks
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [signatureId]);

  if (isLoading) {
    return <Placeholder.Graph style={{ width: 120, height: 80 }} active />;
  }
  
  return imageUrl ? (
      <img src={imageUrl} alt={`Signature ${signatureId}`} style={{ width: 120, height: 80, objectFit: 'contain', background: '#f7f7f7', borderRadius: 4 }} />
  ) : (
      <div style={{ width: 120, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f0f0', color: '#999', borderRadius: 4 }}>
          No Image
      </div>
  );
};


// --- The Main View Page Component ---
const UserSignaturesViewPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  
  // NOTE: You'll need a way to get user details. Here's a mock function.
  // In a real app, you would have an API call like `getUserById(userId)`.
  const getMockUserDetails = async (id: string): Promise<User> => {
    return Promise.resolve({
      userId: id,
      username: 'Super Administrator',
      email: 'superadmin@example.com',
    });
  };
  
  const [user, setUser] = useState<User | null>(null);
  const [signatures, setSignatures] = useState<Signature[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setError("No User ID was found in the URL.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch user details and their signatures at the same time
        const [userResponse, signaturesResponse] = await Promise.all([
          getMockUserDetails(userId), // Replace with your actual user fetch function
          getSignaturesByUser(userId)
        ]);
        setUser(userResponse);
        setSignatures(signaturesResponse.signatures);
      } catch (err: any) {
        setError(err.message || "An error occurred while fetching data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  const getStatusColor = (status: Signature['status']) => {
    switch (status) {
      case 'active': return 'green';
      case 'pending': return 'orange';
      case 'expired': return 'red';
      default: return 'gray';
    }
  };

  if (loading) {
    return <Loader backdrop content="Loading user and signature data..." vertical size="lg" />;
  }

  if (error) {
    return <Message showIcon type="error" header="Error">{error}</Message>;
  }

  return (
    <div style={{ padding: '24px' }}>
      {/* User Details Header */}
      {user && (
        <Panel shaded style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Avatar size="lg" circle>{user.username.charAt(0)}</Avatar>
            <div>
              <h3 style={{ margin: 0 }}>{user.username}</h3>
              <p style={{ margin: 0, color: '#575757' }}>{user.email}</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#9f9f9f', fontFamily: 'monospace' }}>User ID: {user.userId}</p>
            </div>
          </div>
        </Panel>
      )}

      {/* List of Signatures */}
      <h4 style={{ marginBottom: '16px' }}>Digital Signatures ({signatures.length})</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {signatures.length > 0 ? signatures.map(sig => (
          <Panel key={sig.signatureId} bordered bodyFill>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', padding: '16px' }}>
              <SignatureImageDisplay signatureId={sig.signatureId} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold', fontFamily: 'monospace' }}>
                  {sig.signatureId}
                </div>
                <div style={{ display: 'flex', gap: '10px', margin: '8px 0' }}>
                  <Tag color={getStatusColor(sig.status)}>{sig.status.toUpperCase()}</Tag>
                  <Tag color="blue">{sig.type === 'officialRole' ? 'OFFICIAL ROLE' : 'PERSONAL'}</Tag>
                </div>
                <div style={{ fontSize: '12px', color: '#888' }}>
                  Expires: {new Date(sig.expiresAt).toLocaleDateString()}
                </div>
              </div>
              <ButtonToolbar>
                <IconButton icon={<VscEdit />} circle onClick={() => navigate(`/dashboard/signatures/edit/${sig.signatureId}`)} />
                {sig.status === 'pending' && (
                  <IconButton icon={<VscCheck />} color="green" circle appearance="primary" onClick={() => alert(`Approve ${sig.signatureId}`)} />
                )}
                <IconButton icon={<VscTrash />} color="red" circle appearance="primary" onClick={() => alert(`Delete ${sig.signatureId}`)} />
              </ButtonToolbar>
            </div>
          </Panel>
        )) : (
          <Message type="info">This user does not have any digital signatures.</Message>
        )}
      </div>

      {/* Placeholder Section for Applied Documents */}
      <div style={{ marginTop: '40px' }}>
        <h4>Applied Documents</h4>
        <Panel bordered>
          <p style={{ color: '#777' }}>This section will show a list of documents signed by this user.</p>
          <Placeholder.Grid rows={3} columns={6} active style={{ marginTop: '20px' }}/>
        </Panel>
      </div>
    </div>
  );
};

export default UserSignaturesViewPage;