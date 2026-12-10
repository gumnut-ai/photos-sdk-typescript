// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as AlbumsAPI from './albums';
import * as MembersAPI from './members';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * First-party session only. Anyone who can read an album gets its shared link; people who manage the album's sharing create it, change its settings and reset its URL. Signed-in recipients preview and join with the secret from the link in the POST body. API keys and delegated OAuth credentials cannot call these methods.
 */
export class Link extends APIResource {
  /**
   * Create the album's shared link, on, with adding photos allowed and no expiry,
   * and return 201. If the album already has a link, return it unchanged with 200,
   * whether it is on or off.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  create(albumID: string, options?: RequestOptions): APIPromise<AlbumLinkResponse> {
    return this._client.post(path`/api/albums/${albumID}/link`, options);
  }

  /**
   * Return the album's shared link. Anyone who can read the album gets the link
   * while it is on and unexpired; people who manage the album's sharing get it in
   * any state, with its settings.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  retrieve(albumID: string, options?: RequestOptions): APIPromise<AlbumLinkResponse> {
    return this._client.get(path`/api/albums/${albumID}/link`, options);
  }

  /**
   * Change the album link's settings: turn it on or off, allow adding photos, or set
   * or remove its expiry. Turning the link off and on keeps its URL.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  update(albumID: string, body: LinkUpdateParams, options?: RequestOptions): APIPromise<AlbumLinkResponse> {
    return this._client.patch(path`/api/albums/${albumID}/link`, { body, ...options });
  }

  /**
   * Admit the caller to the album with the link's role, or return their unchanged
   * existing access. Retrying is safe. An invalid secret, a link that is off or
   * expired, and an unavailable album all return the same 404.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  join(albumID: string, body: LinkJoinParams, options?: RequestOptions): APIPromise<AlbumLinkJoinResponse> {
    return this._client.post(path`/api/albums/${albumID}/link/join`, { body, ...options });
  }

  /**
   * Return the album, its library and the role joining would give, without admitting
   * the caller. An invalid secret, a link that is off or expired, and an unavailable
   * album all return the same 404.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  preview(
    albumID: string,
    body: LinkPreviewParams,
    options?: RequestOptions,
  ): APIPromise<AlbumLinkPreviewResponse> {
    return this._client.post(path`/api/albums/${albumID}/link/preview`, { body, ...options });
  }

  /**
   * Give the album link a new URL. The old URL stops working at once; people who
   * already joined keep their access.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  reset(albumID: string, options?: RequestOptions): APIPromise<AlbumLinkResponse> {
    return this._client.post(path`/api/albums/${albumID}/link/reset`, options);
  }
}

export interface AlbumLinkJoinResponse {
  /**
   * The caller's active album membership; null when the caller owns the library or
   * is a library Collaborator, whose role a link can't raise.
   */
  membership: MembersAPI.AlbumMembershipResponse | null;

  /**
   * Whether this request admitted the caller or returned unchanged access.
   */
  outcome: 'joined' | 'already_member';
}

export interface AlbumLinkPreviewResponse {
  /**
   * The album the link opens.
   */
  album: AlbumsAPI.AlbumResponse;

  /**
   * A person's role inside one album: the higher of their library role and their
   * album role. owner is the library's owner.
   */
  current_role: 'viewer' | 'contributor' | 'collaborator' | 'owner' | null;

  /**
   * The album's library, without content or storage details.
   */
  library: AlbumLinkPreviewResponse.Library;

  /**
   * Album role the caller would have after joining now: usually contributor while
   * the link lets people add photos, otherwise viewer. A former member whose role
   * was lowered by hand keeps that role, and an existing member keeps their current
   * album role. For the library's owner and its Collaborators, joining changes
   * nothing; see current_role.
   */
  offered_role: 'viewer' | 'contributor' | 'collaborator';
}

export namespace AlbumLinkPreviewResponse {
  /**
   * The album's library, without content or storage details.
   */
  export interface Library {
    /**
     * Library identifier.
     */
    id: string;

    /**
     * Library name.
     */
    name: string;

    /**
     * Owning account summary.
     */
    owner: Shared.UserSummary;
  }
}

export interface AlbumLinkResponse {
  /**
   * The link's settings, or null unless the caller manages the album's sharing.
   */
  settings: AlbumLinkSettings | null;

  /**
   * Complete browser link to the album; its fragment contains a bearer secret.
   */
  url: string;
}

export interface AlbumLinkSettings {
  /**
   * Whether people who joined through the link may add photos. It applies to
   * everyone whose role follows the link.
   */
  add_photos_enabled: boolean;

  /**
   * When the link stops working, or null for no expiry.
   */
  expires_at: string | null;

  /**
   * Whether the link is on. Turning it off and on keeps the same URL.
   */
  link_enabled: boolean;
}

export interface LinkUpdateParams {
  /**
   * Let people who joined through the link add photos. Omit to leave unchanged; null
   * is rejected.
   */
  add_photos_enabled?: boolean | null;

  /**
   * Absolute expiration instant with a timezone offset; must be in the future. Pass
   * null to remove the expiry. Omit to leave unchanged.
   */
  expires_at?: string | null;

  /**
   * Turn the link on or off. Omit to leave unchanged; null is rejected.
   */
  link_enabled?: boolean | null;
}

export interface LinkJoinParams {
  /**
   * Opaque secret from the album link's URL fragment.
   */
  secret: string;
}

export interface LinkPreviewParams {
  /**
   * Opaque secret from the album link's URL fragment.
   */
  secret: string;
}

export declare namespace Link {
  export {
    type AlbumLinkJoinResponse as AlbumLinkJoinResponse,
    type AlbumLinkPreviewResponse as AlbumLinkPreviewResponse,
    type AlbumLinkResponse as AlbumLinkResponse,
    type AlbumLinkSettings as AlbumLinkSettings,
    type LinkUpdateParams as LinkUpdateParams,
    type LinkJoinParams as LinkJoinParams,
    type LinkPreviewParams as LinkPreviewParams,
  };
}
