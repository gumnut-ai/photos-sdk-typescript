// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * First-party session only. People who manage an album's sharing list its members, change their roles, remove them, or stop sharing the album; members leave an album they joined. API keys and delegated OAuth credentials cannot call these methods.
 */
export class Members extends APIResource {
  /**
   * Set an album member's role by hand, or set it back to following the link. Anyone
   * who manages the album's sharing can change any member, including another
   * Collaborator. Repeating the current setting changes nothing.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  update(
    userID: string,
    params: MemberUpdateParams,
    options?: RequestOptions,
  ): APIPromise<AlbumMembershipResponse> {
    const { album_id, ...body } = params;
    return this._client.patch(path`/api/albums/${album_id}/members/${userID}`, { body, ...options });
  }

  /**
   * List the people who joined the album, with their album role, where it comes
   * from, their library role and how many photos they added. Only people who manage
   * the album's sharing can list them.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  list(
    albumID: string,
    query: MemberListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AlbumMemberResponsesCursorPage, AlbumMemberResponse> {
    return this._client.getAPIList(path`/api/albums/${albumID}/members`, CursorPage<AlbumMemberResponse>, {
      query,
      ...options,
    });
  }

  /**
   * End the caller's own album membership, even while the album is in trash. Photos
   * they added stay in the album. Leaving again changes nothing. Library access is
   * unchanged; to leave a library, leave the library.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  leave(albumID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/api/albums/${albumID}/leave`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * End a member's access to the album. Their library access, if any, is unchanged.
   * While the link is on they could rejoin with it, so `reset_link` gives the link a
   * new URL in the same request. Removing someone already removed changes nothing.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  remove(userID: string, params: MemberRemoveParams, options?: RequestOptions): APIPromise<void> {
    const { album_id, reset_link } = params;
    return this._client.delete(path`/api/albums/${album_id}/members/${userID}`, {
      query: { reset_link },
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Remove every album member, the caller included, turn the link off and give it a
   * new URL, in one step. Library members keep their library access. Turning the
   * link on again later shares a URL no removed member has seen.
   *
   * Requires a first-party Gumnut app session: API keys and OAuth access tokens are
   * rejected with 403.
   */
  stopSharing(albumID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/api/albums/${albumID}/stop-sharing`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export type AlbumMemberResponsesCursorPage = CursorPage<AlbumMemberResponse>;

export interface AlbumMemberPage {
  /**
   * Active album members, most recently joined first. The library's owner and
   * library members without an album membership aren't listed.
   */
  data: Array<AlbumMemberResponse>;

  /**
   * Whether another page exists. Pass the last item's ID as `starting_after_id`.
   */
  has_more: boolean;
}

export interface AlbumMemberResponse {
  /**
   * Stable album membership identifier.
   */
  id: string;

  /**
   * Album this membership belongs to.
   */
  album_id: string;

  /**
   * Live (untrashed) photos and videos this member added to the album.
   */
  asset_count: number;

  /**
   * Non-owner library permissions.
   *
   * viewer reads library content. collaborator also edits and organizes content,
   * including trash and restore. Neither administers members or permanently deletes
   * photos or albums.
   */
  library_role: 'viewer' | 'collaborator' | null;

  /**
   * The member's current album role, read from the link's settings when
   * `role_source` is `link`.
   */
  role: 'viewer' | 'contributor' | 'collaborator';

  /**
   * Where an album member's role comes from.
   *
   * link means the role follows the album link's settings: contributor while the
   * link lets people add photos, otherwise viewer. manual means someone who manages
   * the album's sharing set the role by hand.
   */
  role_source: 'link' | 'manual';

  /**
   * Member account summary.
   */
  user: Shared.UserSummary;
}

export interface AlbumMembershipResponse {
  /**
   * Stable album membership identifier.
   */
  id: string;

  /**
   * Album this membership belongs to.
   */
  album_id: string;

  /**
   * The member's current album role, read from the link's settings when
   * `role_source` is `link`.
   */
  role: 'viewer' | 'contributor' | 'collaborator';

  /**
   * Where an album member's role comes from.
   *
   * link means the role follows the album link's settings: contributor while the
   * link lets people add photos, otherwise viewer. manual means someone who manages
   * the album's sharing set the role by hand.
   */
  role_source: 'link' | 'manual';

  /**
   * Member account summary.
   */
  user: Shared.UserSummary;
}

export interface MemberUpdateParams {
  /**
   * Path param: Album ID (with `album_` prefix).
   */
  album_id: string;

  /**
   * Body param: Where an album member's role comes from.
   *
   * link means the role follows the album link's settings: contributor while the
   * link lets people add photos, otherwise viewer. manual means someone who manages
   * the album's sharing set the role by hand.
   */
  role_source: 'link' | 'manual';

  /**
   * Body param: A role on one album.
   *
   * viewer reads the album. contributor also adds photos and removes their own.
   * collaborator also removes anyone's photos from the album and manages its
   * sharing. None of them reaches the rest of the library.
   */
  role?: 'viewer' | 'contributor' | 'collaborator' | null;
}

export interface MemberListParams extends CursorPageParams {}

export interface MemberRemoveParams {
  /**
   * Path param: Album ID (with `album_` prefix).
   */
  album_id: string;

  /**
   * Query param: Also give the album link a new URL. People who already joined keep
   * their access.
   */
  reset_link?: boolean;
}

export declare namespace Members {
  export {
    type AlbumMemberPage as AlbumMemberPage,
    type AlbumMemberResponse as AlbumMemberResponse,
    type AlbumMembershipResponse as AlbumMembershipResponse,
    type AlbumMemberResponsesCursorPage as AlbumMemberResponsesCursorPage,
    type MemberUpdateParams as MemberUpdateParams,
    type MemberListParams as MemberListParams,
    type MemberRemoveParams as MemberRemoveParams,
  };
}
