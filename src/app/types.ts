export interface ScalekitTokenPayload {
  aud: string[];              // audience (client ids)
  client_id: string;          // scalekit client id

  custom_claims: Record<string, any>;

  exp: number;                // expiry (unix timestamp)
  iat: number;                // issued at
  nbf: number;                // not before

  iss: string;                // issuer (scalekit domain)
  jti: string;                // token id

  oid: string;                // organization id
  roles: string[];            // user roles (e.g. admin)
  
  scope: string;              // space-separated scopes
  scopes: string[];           // parsed scopes array

  sid: string;                // session id
  sub: string;                // user id
}