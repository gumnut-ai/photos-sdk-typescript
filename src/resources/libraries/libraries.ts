// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as InvitationsAPI from './invitations';
import {
  InvitationCreateParams,
  InvitationJoinParams,
  InvitationJoinResponse,
  InvitationLinkResponse,
  InvitationListParams,
  InvitationPage,
  InvitationPreviewParams,
  InvitationPreviewResponse,
  InvitationResponse,
  InvitationResponsesCursorPage,
  Invitations,
} from './invitations';
import * as MembersAPI from './members';
import {
  MemberListParams,
  MemberRemoveParams,
  MemberUpdateParams,
  Members,
  MembershipPage,
  MembershipResponse,
  MembershipResponsesCursorPage,
} from './members';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Top-level containers that own assets, albums, people, and everything else.
 */
export class Libraries extends APIResource {
  members: MembersAPI.Members = new MembersAPI.Members(this._client);
  invitations: InvitationsAPI.Invitations = new InvitationsAPI.Invitations(this._client);

  /**
   * Creates an empty library, or reuses a matching live library without changing it.
   * The API checks names within the owning user's account, including trashed
   * libraries, ignoring case and surrounding whitespace. Returns 201 for a new
   * record or 200 for an existing matching name. Only supplied create fields must
   * match; omitted fields leave existing values intact. A different supplied value
   * returns 409 without changing the record; repeating that request does not resolve
   * the conflict. Trashed names are reserved and return 409 until their library is
   * purged. A new library starts empty. A library is the top-level container for
   * assets, albums, people, and faces — most users have exactly one. Does not delete
   * existing records. Only create a new library when the user explicitly asks for a
   * separate container.
   *
   * Credentials restricted to selected libraries receive 403. Use a credential
   * scoped to all libraries for this operation.
   */
  create(body: LibraryCreateParams, options?: RequestOptions): APIPromise<LibraryResponse> {
    return this._client.post('/api/libraries', { body, ...options });
  }

  /**
   * Fetches one library's metadata by ID. Returns the library regardless of trash
   * state for owners; members can only access live libraries.
   */
  retrieve(libraryID: string, options?: RequestOptions): APIPromise<LibraryResponse> {
    return this._client.get(path`/api/libraries/${libraryID}`, options);
  }

  /**
   * Renames a library or changes its description. Non-null supplied values overwrite
   * current metadata; there is no automatic undo. Omitted or null fields are
   * unchanged. Library contents (assets, albums, people, faces) are not affected.
   * Renaming to another record's name in the same owning user, including trashed
   * libraries returns 409. Names ignore case and surrounding whitespace; retrying
   * the same collision does not resolve it.
   */
  update(
    libraryID: string,
    body: LibraryUpdateParams,
    options?: RequestOptions,
  ): APIPromise<LibraryResponse> {
    return this._client.patch(path`/api/libraries/${libraryID}`, { body, ...options });
  }

  /**
   * Returns owned and joined libraries accessible to the authenticated user (no
   * pagination — users typically have one or a handful). A single-library user can
   * usually omit `library_id` on other operations.
   *
   * By default trashed libraries are excluded. Pass `state=trashed` to list the
   * trash drawer (ordered by most recently trashed) or `state=all` for both.
   *
   * In the Gumnut app, the list also has a `guest` entry, after the others, for each
   * library the user reaches only through albums they joined. API keys, OAuth tokens
   * and MCP never get guest entries, and `state=trashed` never includes them.
   *
   * Credentials restricted to selected libraries receive 403. Use a credential
   * scoped to all libraries for this operation.
   */
  list(
    query: LibraryListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<LibraryListResponse> {
    return this._client.get('/api/libraries', { query, ...options });
  }

  /**
   * Expedites the background purge on a **trashed** library: the 90-day undo window
   * is waived and the drain begins claiming this library on the next scheduled tick.
   * Returns immediately; the drain proceeds asynchronously in bounded batches and
   * does not block on completion. Restoring the library still works until the drain
   * finishes purging all assets, but past this point it recovers only the assets the
   * drain hasn't gotten to yet. Returns 409 if the library has not been trashed yet
   * — move it to trash first.
   */
  delete(libraryID: string, options?: RequestOptions): APIPromise<Shared.DeletionResponse> {
    return this._client.delete(path`/api/libraries/${libraryID}`, options);
  }

  /**
   * Restores a previously-trashed library so it reappears in default list/search
   * results. Works as long as the library row still exists — once fetching the
   * library returns 404 the row is gone and restore is no longer possible. If the
   * background drain has already started purging assets, restore succeeds but
   * recovers only the assets the drain hasn't gotten to yet.
   *
   * Reverses moving a library to trash. To restore individual trashed assets within
   * an untrashed library, restore the assets instead.
   */
  restore(libraryID: string, options?: RequestOptions): APIPromise<LibraryResponse> {
    return this._client.post(path`/api/libraries/${libraryID}/restore`, options);
  }

  /**
   * Moves the library and all its contents into the trash. The library becomes
   * inaccessible by default and can be fully restored within 90 days by restoring
   * the library. After 90 days the library's assets are gradually purged in the
   * background; until the library row itself is removed, restore still works but
   * recovers only the assets not yet purged.
   *
   * Idempotent — a second call on an already-trashed library no-ops. To trash
   * individual assets without trashing the whole library, move the assets to trash
   * instead.
   *
   * Returns 409 if this is the user's last live library — every user keeps at least
   * one. Retrying does not clear it; create another library first.
   */
  trash(libraryID: string, options?: RequestOptions): APIPromise<Shared.DeletionResponse> {
    return this._client.post(path`/api/libraries/${libraryID}/trash`, options);
  }
}

/**
 * Represents a user's photo library.
 */
export interface LibraryResponse {
  /**
   * Unique library identifier with 'lib\_' prefix
   */
  id: string;

  /**
   * Total number of assets in this library. Null for `guest`.
   */
  asset_count: number | null;

  /**
   * When this library was created
   */
  created_at: string;

  /**
   * Display name of the library
   */
  name: string;

  owner: Shared.UserSummary;

  /**
   * The caller's role in this library. `guest` marks a library the caller reaches
   * only through albums they joined: they see those albums and nothing else in it.
   */
  role: 'owner' | 'viewer' | 'collaborator' | 'guest';

  /**
   * Bytes of assets currently stored in this library. Null for `guest`.
   */
  storage_used_bytes: number | null;

  /**
   * When this library was last updated
   */
  updated_at: string;

  /**
   * ID of the user who owns this library
   */
  user_id: string;

  /**
   * Optional description text for the library
   */
  description?: string | null;

  /**
   * For `guest`, the number of albums the caller joined in this library. Null for
   * every other role.
   */
  joined_album_count?: number | null;

  /**
   * Maximum bytes this library may store, or null if no per-library limit applies.
   * Null for `guest`.
   */
  storage_limit_bytes?: number | null;
}

export type LibraryListResponse = Array<LibraryResponse>;

export type LibraryDeleteResponse = Shared.DeletionResponse;

export type LibraryTrashResponse = Shared.DeletionResponse;

export interface LibraryCreateParams {
  /**
   * Display name for the new library. Required; must not be blank. Surrounding
   * whitespace is trimmed.
   */
  name: string;

  /**
   * Optional free-form description shown alongside the library name.
   */
  description?: string | null;
}

export interface LibraryUpdateParams {
  /**
   * New free-form description for the library. Omit to leave unchanged.
   */
  description?: string | null;

  /**
   * New display name for the library; must not be blank. Surrounding whitespace is
   * trimmed. Omit or send `null` to leave unchanged.
   */
  name?: string | null;
}

export interface LibraryListParams {
  /**
   * Which set of libraries to return: `live` (default — excludes trashed), `trashed`
   * (only trashed, ordered by most recently trashed), or `all` (both).
   */
  state?: 'live' | 'trashed' | 'all';
}

Libraries.Members = Members;
Libraries.Invitations = Invitations;

export declare namespace Libraries {
  export {
    type LibraryResponse as LibraryResponse,
    type LibraryListResponse as LibraryListResponse,
    type LibraryDeleteResponse as LibraryDeleteResponse,
    type LibraryTrashResponse as LibraryTrashResponse,
    type LibraryCreateParams as LibraryCreateParams,
    type LibraryUpdateParams as LibraryUpdateParams,
    type LibraryListParams as LibraryListParams,
  };

  export {
    Members as Members,
    type MembershipPage as MembershipPage,
    type MembershipResponse as MembershipResponse,
    type MembershipResponsesCursorPage as MembershipResponsesCursorPage,
    type MemberUpdateParams as MemberUpdateParams,
    type MemberListParams as MemberListParams,
    type MemberRemoveParams as MemberRemoveParams,
  };

  export {
    Invitations as Invitations,
    type InvitationJoinResponse as InvitationJoinResponse,
    type InvitationLinkResponse as InvitationLinkResponse,
    type InvitationPage as InvitationPage,
    type InvitationPreviewResponse as InvitationPreviewResponse,
    type InvitationResponse as InvitationResponse,
    type InvitationResponsesCursorPage as InvitationResponsesCursorPage,
    type InvitationCreateParams as InvitationCreateParams,
    type InvitationListParams as InvitationListParams,
    type InvitationJoinParams as InvitationJoinParams,
    type InvitationPreviewParams as InvitationPreviewParams,
  };
}
